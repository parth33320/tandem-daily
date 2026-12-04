import { useCallback, useEffect, useRef, useState } from "react";
import { connectRealtime, disconnectRealtime, isRealtimeConnected } from "@devvit/web/client";
import type { Direction } from "@/shared/api";
import { chatChannelFor, isRoomResponse, isRoomState, roomChannel, type RoomState } from "@/shared/room";

/** Poll interval used only while the realtime socket is not connected (local dev, tests). */
export const ROOM_POLL_MS = 2500;

type Body = Record<string, unknown>;

export function useRoomGame() {
  const [room, setRoom] = useState<RoomState | null>(null);
  const [me, setMe] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const codeRef = useRef<string | null>(null);

  const request = useCallback(async (url: string, body?: Body): Promise<RoomState | null> => {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(url, {
        method: body ? "POST" : "GET",
        headers: { "Content-Type": "application/json" },
        ...(body ? { body: JSON.stringify(body) } : {}),
      });
      const data: unknown = await res.json().catch(() => null);
      if (!res.ok || !isRoomResponse(data)) {
        const message =
          typeof data === "object" && data !== null && "message" in data ? String(data.message) : `HTTP ${res.status}`;
        throw new Error(message);
      }
      // Ignore late responses for a room we've already left.
      if (codeRef.current && codeRef.current !== data.room.code) return null;
      codeRef.current = data.room.code;
      setMe(data.me);
      setRoom(data.room);
      return data.room;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Room request failed");
      return null;
    } finally {
      setBusy(false);
    }
  }, []);

  const myRole = room?.players.find((p) => p.id === me)?.role ?? "player";
  const channel = room ? roomChannel(room.code, chatChannelFor(myRole)) : null;

  // Live updates for this viewer's audience; re-subscribes when a spectator is promoted.
  useEffect(() => {
    if (!channel) return;
    try {
      connectRealtime({
        channel,
        onMessage: (msg) => {
          if (isRoomState(msg) && msg.code === codeRef.current) setRoom(msg);
        },
      });
    } catch (err) {
      console.warn("Realtime unavailable, falling back to polling", err);
    }
    return () => {
      try {
        disconnectRealtime(channel);
      } catch {
        // Already disconnected.
      }
    };
  }, [channel]);

  // Polling fallback when the realtime socket is down.
  const code = room?.code;
  useEffect(() => {
    if (!code || !channel) return;
    const isLive = () => {
      try {
        return isRealtimeConnected(channel);
      } catch {
        return false;
      }
    };
    const id = window.setInterval(() => {
      if (!isLive()) void request(`/api/rooms/${code}`);
    }, ROOM_POLL_MS);
    return () => window.clearInterval(id);
  }, [code, channel, request]);

  const createRoom = useCallback((dir: Direction) => request("/api/rooms", { dir }), [request]);

  const joinRoom = useCallback(
    (rawCode: string, dir: Direction) =>
      request(`/api/rooms/${encodeURIComponent(rawCode.trim().toUpperCase())}/join`, { dir }),
    [request]
  );

  const act = useCallback(
    (path: string, body: Body = {}) => (code ? request(`/api/rooms/${code}/${path}`, body) : Promise.resolve(null)),
    [code, request]
  );

  const startRoom = useCallback(() => act("start"), [act]);
  const answerRoom = useCallback((choice: number) => act("answer", { choice }), [act]);
  const nextRoomCard = useCallback(() => act("next"), [act]);
  const sendChat = useCallback((text: string) => act("chat", { text }), [act]);

  const leaveRoom = useCallback(() => {
    codeRef.current = null;
    setRoom(null);
    setError(null);
  }, []);

  return { me, room, error, busy, createRoom, joinRoom, startRoom, answerRoom, nextRoomCard, sendChat, leaveRoom };
}
