import { redis, realtime } from "@devvit/web/server";
import type { Direction, RoundContent, Word } from "../../shared/api";
import {
  LOCKED_CHOICE,
  ROOM_POINTS_PER_CARD,
  ROOM_TOTAL_ROUNDS,
  chatChannelFor,
  isRoomState,
  roomChannel,
  type ChatChannel,
  type RoomPlayer,
  type RoomState,
} from "../../shared/room";
import { wordPool, type PoolWord } from "../../shared/wordPool";
import { analyzeWordRadicals } from "../../shared/game/radicals";

export const ROOM_TTL_SEC = 7200;
const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const MAX_TX_ATTEMPTS = 5;

const roomKey = (code: string) => `room:${code}`;

function toWord(p: PoolWord): Word {
  const hit = /JP:\s*(.+?)\s*;\s*ZH:\s*(.+)$/i.exec(p.meaning_en.trim());
  const ja = (hit?.[1] ?? p.meaning_en).trim().replace(/[.;]+$/, "");
  const zh = (hit?.[2] ?? ja).trim().replace(/[.;]+$/, "");
  const rel = p.relation === "true_friend" ? "true" : p.relation === "false_friend" ? "false" : "partial";
  return {
    id: p.id, form: p.kanji, zhForm: p.kanji, reading: p.jp_reading, pinyin: p.zh_pinyin,
    ja, zh, relation: rel, category: rel, example: `${p.jp_reading} / ${p.zh_pinyin}`,
    facts: [p.fun_fact], clues: p.clues, radical: p.radical ?? analyzeWordRadicals(p.kanji),
  };
}

const POOL: Word[] = wordPool.map(toWord);

/** Deals ROOM_TOTAL_ROUNDS distinct cards from an xorshift32 stream. */
export function dealRoomCards(seed: number): RoundContent[] {
  const used = new Set<number>();
  const cards: RoundContent[] = [];
  let s = seed >>> 0 || 1;
  const nextRand = () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return s >>> 0;
  };
  const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
  const buildSet = (ans: string, trap: string | null, all: string[]) => {
    const picks: string[] = trap && !same(trap, ans) ? [trap] : [];
    for (let tries = 0; picks.length < 3 && tries < 1000; tries++) {
      const cand = all[nextRand() % all.length] ?? "";
      if (cand && !same(cand, ans) && !picks.some((p) => same(p, cand))) picks.push(cand);
    }
    const correct = nextRand() % 4;
    const options = [...picks];
    options.splice(correct, 0, ans);
    const wrong = [0, 1, 2, 3].filter((i) => i !== correct);
    const keep = wrong[nextRand() % 3];
    return { options, correct, drop: wrong.filter((i) => i !== keep) };
  };

  for (let i = 0; i < ROOM_TOTAL_ROUNDS; i++) {
    const candidates = (i === 0 ? POOL.filter((w) => w.relation !== "false") : POOL).filter((w) => !used.has(w.id));
    const w = candidates[nextRand() % candidates.length];
    if (!w) break;
    used.add(w.id);
    const others = POOL.filter((x) => x.id !== w.id);
    const ja = buildSet(w.ja, w.relation === "true" ? null : w.zh, others.map((x) => x.ja));
    const zh = buildSet(w.zh, w.relation === "true" ? null : w.ja, others.map((x) => x.zh));
    cards.push({ word: w, ...ja, zh });
  }
  return cards;
}

export const correctIndex = (card: RoundContent, dir: Direction) => (dir === "ja2zh" ? card.zh.correct : card.correct);

/** Moves an open question to reveal and awards points once. */
export function revealRound(room: RoomState): void {
  if (room.phase !== "question") return;
  const card = room.cards[room.round - 1];
  room.phase = "reveal";
  room.deadline = 0;
  if (!card) return;
  for (const p of room.players) {
    if (p.role === "player" && p.choice === correctIndex(card, p.dir)) p.score += ROOM_POINTS_PER_CARD;
  }
}

export function randomCode(rand: () => number = Math.random): string {
  return Array.from({ length: 5 }, () => CODE_CHARS[Math.floor(rand() * CODE_CHARS.length)]).join("");
}

export async function loadRoom(code: string): Promise<RoomState | null> {
  const raw = await redis.get(roomKey(code));
  if (!raw) return null;
  const parsed: unknown = JSON.parse(raw);
  return isRoomState(parsed) ? parsed : null;
}

const expiry = () => new Date(Date.now() + ROOM_TTL_SEC * 1000);

/** Stores a brand-new room; false when the code is already taken. */
export async function createRoomRecord(room: RoomState): Promise<boolean> {
  const ok = await redis.set(roomKey(room.code), JSON.stringify(room), { nx: true, expiration: expiry() });
  return Boolean(ok);
}

export type MutateResult = { room: RoomState; changed: boolean } | { error: string; status: 403 | 404 | 409 };

/**
 * Optimistic read-modify-write: WATCH the room key, apply `fn`, and retry if another
 * request wrote the room in between, so concurrent answers/chats are never lost.
 * `fn` returns false to leave the room untouched, or an error to abort.
 */
export async function mutateRoom(
  code: string,
  fn: (room: RoomState) => boolean | { error: string; status: 403 | 404 }
): Promise<MutateResult> {
  for (let attempt = 0; attempt < MAX_TX_ATTEMPTS; attempt++) {
    const txn = await redis.watch(roomKey(code));
    const room = await loadRoom(code);
    if (!room) {
      await txn.unwatch();
      return { error: "Room not found", status: 404 };
    }
    const outcome = fn(room);
    if (typeof outcome === "object") {
      await txn.unwatch();
      return outcome;
    }
    if (!outcome) {
      await txn.unwatch();
      return { room, changed: false };
    }
    try {
      await txn.multi();
      await txn.set(roomKey(code), JSON.stringify(room), { expiration: expiry() });
      const result = await txn.exec();
      if (Array.isArray(result)) return { room, changed: true };
    } catch {
      // Another writer won the race; reload and retry.
    }
  }
  return { error: "Room is busy, try again", status: 409 };
}

/**
 * What one audience may see: only its own chat channel, and during an open question
 * other players' picks are masked so nobody can copy answers from the payload.
 */
export function publicState(room: RoomState, channel: ChatChannel, viewerId?: string): RoomState {
  const players: RoomPlayer[] = room.players.map((p) =>
    room.phase === "question" && p.id !== viewerId && p.choice !== null ? { ...p, choice: LOCKED_CHOICE } : p
  );
  return { ...room, players, chat: room.chat.filter((m) => m.channel === channel) };
}

export function viewFor(room: RoomState, viewerId: string): RoomState {
  const me = room.players.find((p) => p.id === viewerId);
  return publicState(room, chatChannelFor(me?.role ?? "player"), viewerId);
}

/** One broadcast per audience, each carrying only that audience's chat. */
export async function broadcastRoom(room: RoomState): Promise<void> {
  const channels: ChatChannel[] = ["players", "spectators"];
  await Promise.all(
    channels.map(async (ch) => {
      try {
        // JSON round-trip: realtime.send takes a JsonValue, and this is exactly what goes over the wire.
        await realtime.send(roomChannel(room.code, ch), JSON.parse(JSON.stringify(publicState(room, ch))));
      } catch (err) {
        // Clients still get fresh state from HTTP responses and polling.
        console.warn(`realtime.send failed for room ${room.code}/${ch}`, err);
      }
    })
  );
}
