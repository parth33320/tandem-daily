import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import type { RoomResponse, RoomState } from "../../shared/room";

// In-memory Redis with real WATCH semantics: exec() fails if the key changed since watch().
const fake = vi.hoisted(() => {
  const store = new Map<string, string>();
  const versions = new Map<string, number>();
  const bump = (k: string) => versions.set(k, (versions.get(k) ?? 0) + 1);
  const state = { userId: "t2_host" as string | undefined, username: "HostAlice", failExec: 0 };
  const sent: { channel: string; msg: RoomState }[] = [];
  const redis = {
    get: vi.fn(async (k: string) => store.get(k)),
    set: vi.fn(async (k: string, v: string, opts?: { nx?: boolean }) => {
      if (opts?.nx && store.has(k)) return "";
      store.set(k, v);
      bump(k);
      return "OK";
    }),
    watch: vi.fn(async (k: string) => {
      const seen = versions.get(k) ?? 0;
      const queued: [string, string][] = [];
      return {
        unwatch: vi.fn(async () => {}),
        multi: vi.fn(async () => {}),
        set: vi.fn(async (key: string, v: string) => {
          queued.push([key, v]);
        }),
        exec: vi.fn(async () => {
          if (state.failExec > 0) {
            state.failExec--;
            throw new Error("EXECABORT");
          }
          if ((versions.get(k) ?? 0) !== seen) return null;
          for (const [key, v] of queued) {
            store.set(key, v);
            bump(key);
          }
          return queued.map(() => "OK");
        }),
      };
    }),
  };
  return { store, state, sent, redis };
});

vi.mock("@devvit/web/server", () => ({
  context: {
    get userId() {
      return fake.state.userId;
    },
  },
  redis: fake.redis,
  reddit: { getCurrentUsername: vi.fn(async () => fake.state.username) },
  realtime: {
    send: vi.fn(async (channel: string, msg: RoomState) => {
      fake.sent.push({ channel, msg });
    }),
  },
}));

const { rooms } = await import("./rooms");

const as = (userId: string | undefined, username = "Player") => {
  fake.state.userId = userId;
  fake.state.username = username;
};

async function call(path: string, body?: Record<string, unknown>) {
  const res = await rooms.request(path, {
    method: body ? "POST" : "GET",
    headers: { "Content-Type": "application/json" },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const json: unknown = await res.json();
  return { status: res.status, json };
}

async function ok(path: string, body?: Record<string, unknown>): Promise<RoomResponse> {
  const { status, json } = await call(path, body);
  if (status >= 300) throw new Error(`${path} -> ${status} ${JSON.stringify(json)}`);
  return json as RoomResponse;
}

const stored = (code: string): RoomState => JSON.parse(fake.store.get(`room:${code}`) ?? "null");

async function hostRoom(dir = "zh2ja") {
  as("t2_host", "HostAlice");
  return (await ok("/", { dir })).room.code;
}

async function startedRoom(guests: [string, string, string?][] = [["t2_bob", "Bob"]]) {
  const code = await hostRoom();
  for (const [id, name, dir] of guests) {
    as(id, name);
    await ok(`/${code}/join`, { dir: dir ?? "zh2ja" });
  }
  as("t2_host", "HostAlice");
  await ok(`/${code}/start`, {});
  return code;
}

beforeEach(() => {
  fake.store.clear();
  fake.sent.length = 0;
  fake.state.failExec = 0;
  as("t2_host", "HostAlice");
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("identity", () => {
  it("rejects logged-out users on every route", async () => {
    as(undefined);
    expect((await call("/", {})).status).toBe(401);
    expect((await call("/ABCDE/join", {})).status).toBe(401);
    expect((await call("/ABCDE")).status).toBe(401);
  });

  it("ignores a client-supplied playerId and uses the Reddit user", async () => {
    const code = await hostRoom();
    as("t2_mallory", "Mallory");
    // Mallory claims to be the host; the server still treats her as herself.
    const res = await call(`/${code}/start`, { playerId: "t2_host" });
    expect(res.status).toBe(403);
    expect(stored(code).phase).toBe("waiting");
  });
});

describe("create and join", () => {
  it("creates a waiting room with the caller as host and broadcasts to both channels", async () => {
    const res = await ok("/", { dir: "ja2zh" });
    expect(res.me).toBe("t2_host");
    expect(res.room.code).toMatch(/^[A-HJ-NP-Z2-9]{5}$/);
    expect(res.room.players).toEqual([
      { id: "t2_host", name: "HostAlice", dir: "ja2zh", role: "player", score: 0, choice: null },
    ]);
    expect(fake.sent.map((s) => s.channel).sort()).toEqual([
      `room_${res.room.code}_players`,
      `room_${res.room.code}_spectators`,
    ]);
  });

  it("retries when a generated code is already taken", async () => {
    const seq = [0, 0, 0, 0, 0, 0.5, 0.5, 0.5, 0.5, 0.5];
    vi.spyOn(Math, "random").mockImplementation(() => seq.shift() ?? 0.9);
    fake.store.set("room:AAAAA", "{}");
    as("t2_host");
    const res = await ok("/", {});
    expect(res.room.code).not.toBe("AAAAA");
  });

  it("seats pre-start joiners as players and mid-game joiners as spectators", async () => {
    const code = await startedRoom();
    as("t2_cara", "Cara");
    const res = await ok(`/${code}/join`, { dir: "zh2ja" });
    expect(res.room.players.map((p) => [p.name, p.role])).toEqual([
      ["HostAlice", "player"],
      ["Bob", "player"],
      ["Cara", "spectator"],
    ]);
  });

  it("supports many players without duplicating a rejoining one", async () => {
    const code = await hostRoom();
    for (let i = 0; i < 12; i++) {
      as(`t2_p${i}`, `P${i}`);
      await ok(`/${code}/join`, {});
    }
    as("t2_p3", "P3");
    await ok(`/${code}/join`, { dir: "ja2zh" });
    const room = stored(code);
    expect(room.players).toHaveLength(13);
    expect(room.players.find((p) => p.id === "t2_p3")?.dir).toBe("ja2zh");
  });

  it("404s unknown or malformed codes", async () => {
    as("t2_bob");
    expect((await call("/ZZZZZ/join", {})).status).toBe(404);
    expect((await call("/bad!/join", {})).status).toBe(404);
  });
});

describe("game flow", () => {
  it("only the host can deal; dealing gives 5 distinct cards and a deadline", async () => {
    const code = await hostRoom();
    as("t2_bob", "Bob");
    await ok(`/${code}/join`, {});
    expect((await call(`/${code}/start`, {})).status).toBe(403);

    as("t2_host");
    const { room } = await ok(`/${code}/start`, {});
    expect(room.phase).toBe("question");
    expect(room.round).toBe(1);
    expect(new Set(room.cards.map((c) => c.word.id)).size).toBe(5);
    expect(room.cards[0]?.word.relation).not.toBe("false");
    expect(room.deadline).toBeGreaterThan(Date.now());
  });

  it("masks other players' picks while the question is open", async () => {
    const code = await startedRoom();
    as("t2_bob", "Bob");
    const own = await ok(`/${code}/answer`, { choice: 2 });
    expect(own.room.players.find((p) => p.id === "t2_bob")?.choice).toBe(2);

    as("t2_host");
    const other = await ok(`/${code}`);
    expect(other.room.players.find((p) => p.id === "t2_bob")?.choice).toBe(-1);
    for (const { msg } of fake.sent) {
      if (msg.phase === "question") for (const p of msg.players) expect([null, -1]).toContain(p.choice);
    }
  });

  it("reveals when every player answered and scores each by their own direction", async () => {
    const code = await startedRoom([["t2_bob", "Bob", "ja2zh"]]);
    const card = stored(code).cards[0];
    if (!card) throw new Error("no card");
    as("t2_host");
    await ok(`/${code}/answer`, { choice: card.correct });
    as("t2_bob", "Bob");
    const { room } = await ok(`/${code}/answer`, { choice: card.zh.correct });
    expect(room.phase).toBe("reveal");
    expect(room.players.map((p) => p.score)).toEqual([100, 100]);
  });

  it("rejects out-of-range picks, double answers and spectator answers", async () => {
    const code = await startedRoom();
    as("t2_bob", "Bob");
    await ok(`/${code}/answer`, { choice: 7 });
    expect(stored(code).players[1]?.choice).toBeNull();
    await ok(`/${code}/answer`, { choice: 1 });
    await ok(`/${code}/answer`, { choice: 3 });
    expect(stored(code).players[1]?.choice).toBe(1);

    as("t2_cara", "Cara");
    await ok(`/${code}/join`, {});
    await ok(`/${code}/answer`, { choice: 0 });
    expect(stored(code).players.find((p) => p.id === "t2_cara")?.choice).toBeNull();
  });

  it("keeps both answers when two players answer at the same moment", async () => {
    const code = await startedRoom([["t2_bob", "Bob"], ["t2_cara", "Cara"]]);
    // Each request runs as its own user; the fake reads userId at call time, so serialize identity per call.
    const answer = async (id: string, choice: number) => {
      as(id);
      const p = rooms.request(`/${code}/answer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ choice }),
      });
      await Promise.resolve();
      return p;
    };
    const watchesBefore = fake.redis.watch.mock.calls.length;
    await Promise.all([answer("t2_bob", 1), answer("t2_cara", 2)]);
    // Two writes + at least one retry proves the requests really collided.
    expect(fake.redis.watch.mock.calls.length - watchesBefore).toBeGreaterThanOrEqual(3);
    const room = stored(code);
    expect(room.players.find((p) => p.id === "t2_bob")?.choice).toBe(1);
    expect(room.players.find((p) => p.id === "t2_cara")?.choice).toBe(2);
  });

  it("returns 409 when the room stays contended", async () => {
    const code = await startedRoom();
    fake.state.failExec = 10;
    as("t2_bob", "Bob");
    expect((await call(`/${code}/answer`, { choice: 0 })).status).toBe(409);
  });

  it("host advances reveal → next card (promoting spectators) → final, then can re-deal", async () => {
    const code = await startedRoom();
    as("t2_cara", "Cara");
    await ok(`/${code}/join`, {});
    as("t2_bob", "Bob");
    expect((await call(`/${code}/next`, {})).status).toBe(403);

    as("t2_host");
    expect((await ok(`/${code}/next`, {})).room.phase).toBe("reveal");
    const r2 = (await ok(`/${code}/next`, {})).room;
    expect(r2.round).toBe(2);
    expect(r2.players.every((p) => p.role === "player" && p.choice === null)).toBe(true);
    for (let round = 2; round <= 5; round++) {
      await ok(`/${code}/next`, {}); // reveal
      if (round < 5) await ok(`/${code}/next`, {}); // next card
    }
    const done = (await ok(`/${code}/next`, {})).room;
    expect(done.phase).toBe("final");
    const again = (await ok(`/${code}/start`, {})).room;
    expect(again.phase).toBe("question");
    expect(again.players.every((p) => p.score === 0)).toBe(true);
  });
});

describe("chat isolation", () => {
  it("routes messages by role and only returns the viewer's channel", async () => {
    const code = await startedRoom();
    as("t2_cara", "Cara");
    await ok(`/${code}/join`, {});
    const spec = await ok(`/${code}/chat`, { text: "  secret spectator msg  " });
    expect(spec.room.chat.map((m) => m.text)).toEqual(["secret spectator msg"]);

    as("t2_bob", "Bob");
    const player = await ok(`/${code}/chat`, { text: "gl hf" });
    expect(player.room.chat.map((m) => [m.name, m.channel])).toEqual([["Bob", "players"]]);

    for (const { channel, msg } of fake.sent) {
      const want = channel.endsWith("_spectators") ? "spectators" : "players";
      for (const m of msg.chat) expect(m.channel).toBe(want);
    }
  });

  it("trims, length-limits and caps history; ignores blanks and strangers", async () => {
    const code = await startedRoom();
    as("t2_bob", "Bob");
    await ok(`/${code}/chat`, { text: "   " });
    await ok(`/${code}/chat`, { text: "x".repeat(500) });
    expect(stored(code).chat).toHaveLength(1);
    expect(stored(code).chat[0]?.text).toHaveLength(240);
    for (let i = 0; i < 90; i++) await ok(`/${code}/chat`, { text: `m${i}` });
    expect(stored(code).chat).toHaveLength(80);

    as("t2_stranger", "Stranger");
    await ok(`/${code}/chat`, { text: "hi" });
    expect(stored(code).chat.some((m) => m.name === "Stranger")).toBe(false);
  });

  it("still answers HTTP requests when realtime is down", async () => {
    const { realtime } = await import("@devvit/web/server");
    vi.mocked(realtime.send).mockRejectedValue(new Error("realtime disabled"));
    as("t2_host");
    expect((await call("/", {})).status).toBe(201);
  });
});
