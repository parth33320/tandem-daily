// Model-based property test for the room state machine (fast-check).
// Random sequences of join / deal / answer / advance / chat from four users run against
// the real route handlers; after every step we check the scoring and spectator rules.
import { describe, it, expect, vi, beforeEach } from "vitest";
import fc from "fast-check";
import type { RoomState } from "../../shared/room";

const fake = vi.hoisted(() => {
  const store = new Map<string, string>();
  const state = { userId: "t2_host" as string | undefined };
  const redis = {
    get: vi.fn(async (k: string) => store.get(k)),
    set: vi.fn(async (k: string, v: string, opts?: { nx?: boolean }) => {
      if (opts?.nx && store.has(k)) return "";
      store.set(k, v);
      return "OK";
    }),
    watch: vi.fn(async () => {
      const queued: [string, string][] = [];
      return {
        unwatch: vi.fn(async () => {}),
        multi: vi.fn(async () => {}),
        set: vi.fn(async (key: string, v: string) => {
          queued.push([key, v]);
        }),
        exec: vi.fn(async () => {
          for (const [key, v] of queued) store.set(key, v);
          return queued.map(() => "OK");
        }),
      };
    }),
  };
  return { store, state, redis };
});

vi.mock("@devvit/web/server", () => ({
  context: {
    get userId() {
      return fake.state.userId;
    },
  },
  redis: fake.redis,
  reddit: { getCurrentUsername: vi.fn(async () => fake.state.userId?.slice(3) ?? "anon") },
  realtime: { send: vi.fn(async () => {}) },
}));

const { rooms } = await import("./rooms");

const HOST = "t2_host";
const USERS = [HOST, "t2_bob", "t2_cara", "t2_dan"] as const;

type Cmd =
  | { kind: "join"; user: string }
  | { kind: "start"; user: string }
  | { kind: "answer"; user: string; choice: number }
  | { kind: "next"; user: string }
  | { kind: "chat"; user: string };

const user = fc.constantFrom(...USERS);
// Biased toward realistic play (host deals/advances, in-range answers) so runs reach
// reveals, with a minority of non-host and out-of-range attempts to test the guards.
const cmd: fc.Arbitrary<Cmd> = fc.oneof(
  { weight: 3, arbitrary: user.map((u) => ({ kind: "join" as const, user: u })) },
  { weight: 2, arbitrary: fc.constant({ kind: "start" as const, user: HOST }) },
  { weight: 1, arbitrary: user.map((u) => ({ kind: "start" as const, user: u })) },
  { weight: 8, arbitrary: fc.record({ kind: fc.constant("answer" as const), user, choice: fc.integer({ min: 0, max: 3 }) }) },
  // -1 and 4 are out of range on purpose.
  { weight: 1, arbitrary: fc.record({ kind: fc.constant("answer" as const), user, choice: fc.constantFrom(-1, 4) }) },
  { weight: 4, arbitrary: fc.constant({ kind: "next" as const, user: HOST }) },
  { weight: 1, arbitrary: user.map((u) => ({ kind: "next" as const, user: u })) },
  { weight: 1, arbitrary: user.map((u) => ({ kind: "chat" as const, user: u })) }
);

async function send(path: string, as: string, body: Record<string, unknown>) {
  fake.state.userId = as;
  await rooms.request(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

const read = (code: string): RoomState => JSON.parse(fake.store.get(`room:${code}`) ?? "null");

async function run(code: string, c: Cmd) {
  if (c.kind === "join") return send(`/${code}/join`, c.user, {});
  if (c.kind === "start") return send(`/${code}/start`, c.user, {});
  if (c.kind === "answer") return send(`/${code}/answer`, c.user, { choice: c.choice });
  if (c.kind === "next") return send(`/${code}/next`, c.user, {});
  return send(`/${code}/chat`, c.user, { text: "hi" });
}

beforeEach(() => {
  fake.store.clear();
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

describe("property: the room flow is fair", () => {
  it("never awards a card twice, only awards at reveal, and never lets a spectator answer", async () => {
    // Proves the random runs actually reached the interesting states (not a vacuous pass).
    const coverage = { reveals: 0, awards: 0, spectatorAnswers: 0 };
    await fc.assert(
      fc.asyncProperty(fc.array(cmd, { minLength: 1, maxLength: 80 }), async (cmds) => {
        fake.store.clear();
        fake.state.userId = HOST;
        const res = await rooms.request("/", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
        const { room } = (await res.json()) as { room: RoomState };
        const code = room.code;
        let game = 0; // increments on every successful deal
        const awarded = new Set<string>(); // `${game}:${round}:${playerId}`

        for (const c of cmds) {
          const before = read(code);
          await run(code, c);
          const after = read(code);
          if (before.phase === "question" && after.phase === "reveal") coverage.reveals++;
          if (c.kind === "answer" && before.players.find((x) => x.id === c.user)?.role === "spectator") coverage.spectatorAnswers++;

          const dealt = after.round === 1 && after.phase === "question" && (before.phase === "waiting" || before.phase === "final");
          if (dealt) {
            game++;
            // A fresh deal resets everyone to a 0-point player.
            for (const p of after.players) {
              expect(p.score).toBe(0);
              expect(p.role).toBe("player");
            }
            continue;
          }

          for (const p of after.players) {
            const prev = before.players.find((x) => x.id === p.id);
            const gained = p.score - (prev?.score ?? 0);
            if (gained === 0) continue;

            // Points only ever arrive as exactly one card's worth, at the moment of reveal,
            // for someone who was a player (not a spectator) in that round...
            expect(gained).toBe(100);
            expect(before.phase).toBe("question");
            expect(after.phase).toBe("reveal");
            expect(after.round).toBe(before.round);
            expect(prev?.role).toBe("player");
            // ...and never twice for the same card.
            const key = `${game}:${after.round}:${p.id}`;
            expect(awarded.has(key)).toBe(false);
            awarded.add(key);
            coverage.awards++;
          }

          for (const p of after.players) {
            // A player can never have more than one card's worth per round dealt so far.
            expect(p.score).toBeLessThanOrEqual(100 * Math.max(0, after.round));
            // Spectators never hold an answer.
            if (p.role === "spectator") expect(p.choice).toBeNull();
          }

          // A spectator's answer request changes nothing about them.
          if (c.kind === "answer") {
            const prev = before.players.find((x) => x.id === c.user);
            const now = after.players.find((x) => x.id === c.user);
            if (prev?.role === "spectator") expect(now).toEqual(prev);
          }

          // Only the host can move the game forward.
          if ((c.kind === "next" || c.kind === "start") && c.user !== HOST) {
            expect([after.phase, after.round]).toEqual([before.phase, before.round]);
          }
        }
      }),
      { numRuns: 300, seed: 42 }
    );
    expect(coverage, JSON.stringify(coverage)).toEqual({
      reveals: expect.any(Number),
      awards: expect.any(Number),
      spectatorAnswers: expect.any(Number),
    });
    // Non-vacuous coverage: the runs must exercise reveals, scoring, and spectators.
    expect(coverage.reveals, JSON.stringify(coverage)).toBeGreaterThan(10);
    expect(coverage.awards, JSON.stringify(coverage)).toBeGreaterThan(0);
    expect(coverage.spectatorAnswers, JSON.stringify(coverage)).toBeGreaterThan(0);
  });
});
