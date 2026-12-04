import type { Direction, RoundContent } from "./api";

export type RoomRole = "player" | "spectator";
export type RoomPhase = "waiting" | "question" | "reveal" | "final";
export type ChatChannel = "players" | "spectators";

export type RoomPlayer = {
  /** Reddit user id (t2_…), assigned by the server — never trusted from the client. */
  id: string;
  name: string;
  dir: Direction;
  role: RoomRole;
  score: number;
  /**
   * Chosen option index. While a question is open, other players' picks are masked
   * to LOCKED_CHOICE so the broadcast can't be used to copy answers.
   */
  choice: number | null;
};

export type RoomChatMessage = {
  id: string;
  name: string;
  text: string;
  channel: ChatChannel;
};

export type RoomState = {
  code: string;
  phase: RoomPhase;
  round: number;
  creatorId: string;
  cards: RoundContent[];
  players: RoomPlayer[];
  chat: RoomChatMessage[];
  /** Epoch ms when the current question auto-reveals; 0 when no question is open. */
  deadline: number;
};

/** Every room HTTP response: the viewer's filtered state plus who the viewer is. */
export type RoomResponse = { room: RoomState; me: string };

export const ROOM_TOTAL_ROUNDS = 5;
export const ROOM_ROUND_SECONDS = 15;
export const ROOM_POINTS_PER_CARD = 100;
export const ROOM_CHAT_LIMIT = 80;
export const ROOM_CHAT_MAX_CHARS = 240;
/** Placeholder for "has answered" while the question is still open. */
export const LOCKED_CHOICE = -1;

export const chatChannelFor = (role: RoomRole): ChatChannel => (role === "spectator" ? "spectators" : "players");

/** Realtime channel names may not contain ':'. */
export const roomChannel = (code: string, channel: ChatChannel) => `room_${code}_${channel}`;

export const ROOM_CODE_PATTERN = /^[A-HJ-NP-Z2-9]{5}$/;

function isRecord(x: unknown): x is Record<string, unknown> {
  return typeof x === "object" && x !== null && !Array.isArray(x);
}

export function isRoomState(x: unknown): x is RoomState {
  return (
    isRecord(x) &&
    typeof x.code === "string" &&
    typeof x.phase === "string" &&
    typeof x.round === "number" &&
    typeof x.creatorId === "string" &&
    Array.isArray(x.cards) &&
    Array.isArray(x.players) &&
    Array.isArray(x.chat)
  );
}

export function isRoomResponse(x: unknown): x is RoomResponse {
  return isRecord(x) && typeof x.me === "string" && isRoomState(x.room);
}
