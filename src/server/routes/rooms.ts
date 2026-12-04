import { Hono, type Context } from "hono";
import { context, reddit } from "@devvit/web/server";
import type { Direction } from "../../shared/api";
import {
  ROOM_CHAT_LIMIT,
  ROOM_CHAT_MAX_CHARS,
  ROOM_CODE_PATTERN,
  ROOM_ROUND_SECONDS,
  ROOM_TOTAL_ROUNDS,
  chatChannelFor,
  type RoomResponse,
  type RoomState,
} from "../../shared/room";
import {
  broadcastRoom,
  createRoomRecord,
  dealRoomCards,
  loadRoom,
  mutateRoom,
  randomCode,
  revealRound,
  viewFor,
  type MutateResult,
} from "../core/roomStore";

export const rooms = new Hono();

const DIRECTIONS: Direction[] = ["zh2ja", "ja2zh", "en"];
const asDirection = (d: unknown): Direction => DIRECTIONS.find((x) => x === d) ?? "zh2ja";

/** The caller is always the logged-in Reddit user; client-sent ids are ignored. */
function currentUserId(): string | null {
  return context.userId ?? null;
}

async function displayName(fallback: string): Promise<string> {
  const name = await reddit.getCurrentUsername().catch(() => undefined);
  return String(name ?? fallback).slice(0, 24);
}

async function readJson(c: Context): Promise<Record<string, unknown>> {
  const body: unknown = await c.req.json().catch(() => ({}));
  return typeof body === "object" && body !== null ? { ...body } : {};
}

const parseCode = (raw: string) => {
  const code = raw.trim().toUpperCase();
  return ROOM_CODE_PATTERN.test(code) ? code : null;
};

const respond = (c: Context, room: RoomState, me: string, status: 200 | 201 = 200) =>
  c.json<RoomResponse>({ room: viewFor(room, me), me }, status);

async function finish(c: Context, result: MutateResult, me: string) {
  if ("error" in result) return c.json({ message: result.error }, result.status);
  if (result.changed) await broadcastRoom(result.room);
  return respond(c, result.room, me);
}

/** Shared guard: logged in + valid code. Returns [me, code] or a Response. */
function guard(c: Context): [string, string] | Response {
  const me = currentUserId();
  if (!me) return c.json({ message: "Log in to Reddit to play live rooms" }, 401);
  const code = parseCode(c.req.param("code") ?? "");
  if (!code) return c.json({ message: "Room not found" }, 404);
  return [me, code];
}

rooms.post("/", async (c) => {
  const me = currentUserId();
  if (!me) return c.json({ message: "Log in to Reddit to play live rooms" }, 401);
  const body = await readJson(c);
  const name = await displayName("Host");
  for (let attempt = 0; attempt < 5; attempt++) {
    const room: RoomState = {
      code: randomCode(),
      phase: "waiting",
      round: 0,
      creatorId: me,
      cards: [],
      players: [{ id: me, name, dir: asDirection(body.dir), role: "player", score: 0, choice: null }],
      chat: [],
      deadline: 0,
    };
    if (await createRoomRecord(room)) {
      await broadcastRoom(room);
      return respond(c, room, me, 201);
    }
  }
  return c.json({ message: "Could not allocate a room code" }, 409);
});

rooms.get("/:code", async (c) => {
  const g = guard(c);
  if (g instanceof Response) return g;
  const [me, code] = g;
  const room = await loadRoom(code);
  if (!room) return c.json({ message: "Room not found" }, 404);
  return respond(c, room, me);
});

rooms.post("/:code/join", async (c) => {
  const g = guard(c);
  if (g instanceof Response) return g;
  const [me, code] = g;
  const body = await readJson(c);
  const name = await displayName("Player");
  const result = await mutateRoom(code, (room) => {
    const existing = room.players.find((p) => p.id === me);
    if (existing) {
      existing.dir = asDirection(body.dir ?? existing.dir);
      return true;
    }
    // Joining mid-game: watch this card, play from the next one.
    const role = room.phase === "waiting" ? "player" : "spectator";
    room.players.push({ id: me, name, dir: asDirection(body.dir), role, score: 0, choice: null });
    return true;
  });
  return finish(c, result, me);
});

rooms.post("/:code/start", async (c) => {
  const g = guard(c);
  if (g instanceof Response) return g;
  const [me, code] = g;
  const result = await mutateRoom(code, (room) => {
    if (room.creatorId !== me) return { error: "Only the host can deal", status: 403 };
    if (room.phase !== "waiting" && room.phase !== "final") return false;
    room.cards = dealRoomCards((Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0);
    room.round = 1;
    room.phase = "question";
    room.deadline = Date.now() + ROOM_ROUND_SECONDS * 1000;
    for (const p of room.players) Object.assign(p, { role: "player", score: 0, choice: null });
    return true;
  });
  return finish(c, result, me);
});

rooms.post("/:code/answer", async (c) => {
  const g = guard(c);
  if (g instanceof Response) return g;
  const [me, code] = g;
  const body = await readJson(c);
  const choice = Number(body.choice);
  const result = await mutateRoom(code, (room) => {
    const p = room.players.find((x) => x.id === me);
    if (!p || room.phase !== "question" || p.role !== "player" || p.choice !== null) return false;
    if (!Number.isInteger(choice) || choice < 0 || choice > 3) return false;
    p.choice = choice;
    const active = room.players.filter((x) => x.role === "player");
    if (active.every((x) => x.choice !== null)) revealRound(room);
    return true;
  });
  return finish(c, result, me);
});

rooms.post("/:code/next", async (c) => {
  const g = guard(c);
  if (g instanceof Response) return g;
  const [me, code] = g;
  const result = await mutateRoom(code, (room) => {
    if (room.creatorId !== me) return { error: "Only the host can advance", status: 403 };
    if (room.phase === "question") {
      revealRound(room);
    } else if (room.phase === "reveal" && room.round >= ROOM_TOTAL_ROUNDS) {
      room.phase = "final";
    } else if (room.phase === "reveal") {
      room.round += 1;
      room.phase = "question";
      room.deadline = Date.now() + ROOM_ROUND_SECONDS * 1000;
      // Spectators who joined mid-round are promoted on the next card.
      for (const p of room.players) Object.assign(p, { role: "player", choice: null });
    } else {
      return false;
    }
    return true;
  });
  return finish(c, result, me);
});

rooms.post("/:code/chat", async (c) => {
  const g = guard(c);
  if (g instanceof Response) return g;
  const [me, code] = g;
  const body = await readJson(c);
  const text = String(body.text ?? "").trim().slice(0, ROOM_CHAT_MAX_CHARS);
  const result = await mutateRoom(code, (room) => {
    const p = room.players.find((x) => x.id === me);
    if (!p || !text) return false;
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    room.chat = [...room.chat, { id, name: p.name, text, channel: chatChannelFor(p.role) }].slice(-ROOM_CHAT_LIMIT);
    return true;
  });
  return finish(c, result, me);
});
