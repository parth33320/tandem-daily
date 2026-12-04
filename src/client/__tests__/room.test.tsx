import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, render, renderHook, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import type { RoomPlayer, RoomState } from "@/shared/room";
import { dealDailyCards } from "../lib/daily";
import { WORDS } from "../lib/words";

const rt = vi.hoisted(() => ({
  handlers: new Map<string, (msg: unknown) => void>(),
  connected: false,
}));

vi.mock("@devvit/web/client", () => ({
  connectRealtime: vi.fn((opts: { channel: string; onMessage: (m: unknown) => void }) => {
    rt.handlers.set(opts.channel, opts.onMessage);
    return { disconnect: vi.fn() };
  }),
  disconnectRealtime: vi.fn((channel: string) => rt.handlers.delete(channel)),
  isRealtimeConnected: vi.fn(() => rt.connected),
}));

const { RoomChat } = await import("../components/RoomChat");
const { RoomScreen } = await import("../components/RoomScreen");
const { useRoomGame, ROOM_POLL_MS } = await import("../hooks/useRoomGame");

const cards = dealDailyCards(3, "zh2ja", WORDS, 99);
const player = (id: string, name: string, extra: Partial<RoomPlayer> = {}): RoomPlayer => ({
  id, name, dir: "zh2ja", role: "player", score: 0, choice: null, ...extra,
});
const makeRoom = (extra: Partial<RoomState> = {}): RoomState => ({
  code: "PARTY",
  phase: "waiting",
  round: 0,
  creatorId: "t2_host",
  cards,
  players: [player("t2_host", "Alice"), player("t2_bob", "Bob")],
  chat: [],
  deadline: 0,
  ...extra,
});

const handlers = () => ({
  onStart: vi.fn(), onAnswer: vi.fn(), onNext: vi.fn(), onSendChat: vi.fn(), onLeave: vi.fn(),
});

describe("RoomChat", () => {
  it("starts collapsed, counts unread, and sends trimmed messages", async () => {
    const user = userEvent.setup();
    const onSend = vi.fn();
    const msg = (id: string) => ({ id, name: "Bob", text: `hi ${id}`, channel: "players" as const });
    const { rerender } = render(<RoomChat messages={[]} isSpectator={false} onSend={onSend} />);
    expect(screen.queryByTestId("room-chat-input")).not.toBeInTheDocument();

    rerender(<RoomChat messages={[msg("1"), msg("2")]} isSpectator={false} onSend={onSend} />);
    expect(screen.getByTestId("room-chat-unread")).toHaveTextContent("+2");

    await user.click(screen.getByTestId("room-chat-toggle"));
    expect(screen.queryByTestId("room-chat-unread")).not.toBeInTheDocument();
    expect(screen.getByTestId("room-chat-list")).toHaveTextContent("hi 2");
    await user.type(screen.getByTestId("room-chat-input"), "  gg  ");
    await user.click(screen.getByTestId("room-chat-send"));
    expect(onSend).toHaveBeenCalledWith("gg");
    expect(screen.getByTestId("room-chat-input")).toHaveValue("");

    await user.click(screen.getByTestId("room-chat-toggle"));
    rerender(<RoomChat messages={[msg("1"), msg("2"), msg("3")]} isSpectator={false} onSend={onSend} />);
    expect(screen.getByTestId("room-chat-unread")).toHaveTextContent("+1");
  });

  it("labels the spectator lounge", () => {
    render(<RoomChat messages={[]} isSpectator onSend={vi.fn()} />);
    expect(screen.getByTestId("room-chat-toggle")).toHaveTextContent("Spectator Lounge");
  });
});

describe("RoomScreen", () => {
  it("lets only the host deal in the lobby", () => {
    const h = handlers();
    const { rerender } = render(<RoomScreen room={makeRoom()} me="t2_host" {...h} />);
    expect(screen.getByTestId("room-code-badge")).toHaveTextContent("ROOM PARTY · 2P");
    expect(screen.getByTestId("room-player-list")).toHaveTextContent("Alice (Host)");
    expect(screen.getByTestId("room-start-button")).toHaveTextContent("Deal Cards (2 Players)");
    rerender(<RoomScreen room={makeRoom()} me="t2_bob" {...h} />);
    expect(screen.queryByTestId("room-start-button")).not.toBeInTheDocument();
    expect(screen.getByTestId("room-waiting-host")).toBeInTheDocument();
  });

  it("shows four answers to players, none to spectators, and locks after answering", async () => {
    const user = userEvent.setup();
    const h = handlers();
    const q = makeRoom({ phase: "question", round: 1, deadline: Date.now() + 15_000 });
    const { rerender } = render(<RoomScreen room={q} me="t2_bob" {...h} />);
    expect(screen.getByTestId("room-round")).toHaveTextContent("Round 1 / 5");
    await user.click(screen.getByTestId("answer-option-2"));
    expect(h.onAnswer).toHaveBeenCalledWith(2);

    const locked = { ...q, players: [player("t2_host", "Alice"), player("t2_bob", "Bob", { choice: 2 })] };
    rerender(<RoomScreen room={locked} me="t2_bob" {...h} />);
    expect(screen.getByTestId("answer-option-0")).toBeDisabled();
    expect(screen.getByTestId("room-answer-status")).toHaveTextContent("Bob: ✓ locked");
    expect(screen.queryByTestId("room-force-reveal")).not.toBeInTheDocument();

    const watching = { ...q, players: [...q.players, player("t2_cara", "Cara", { role: "spectator" })] };
    rerender(<RoomScreen room={watching} me="t2_cara" {...h} />);
    expect(screen.queryByTestId("answer-option-0")).not.toBeInTheDocument();
    expect(screen.getByTestId("spectator-badge")).toBeInTheDocument();
    expect(screen.getByTestId("room-chat-toggle")).toHaveTextContent("Spectator Lounge");
  });

  it("auto-reveals once from the host's client when the timer runs out", () => {
    vi.useFakeTimers();
    try {
      const h = handlers();
      const q = makeRoom({ phase: "question", round: 1, deadline: Date.now() + 2_000 });
      render(<RoomScreen room={q} me="t2_host" {...h} />);
      act(() => {
        vi.advanceTimersByTime(1_000);
      });
      expect(h.onNext).not.toHaveBeenCalled();
      act(() => {
        vi.advanceTimersByTime(2_000);
      });
      expect(h.onNext).toHaveBeenCalledTimes(1);
      act(() => {
        vi.advanceTimersByTime(5_000);
      });
      expect(h.onNext).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it("only the host can advance from the reveal; results show per player", () => {
    const h = handlers();
    const card = cards[0];
    if (!card) throw new Error("no card");
    const players = [
      player("t2_host", "Alice", { choice: card.correct, score: 100 }),
      player("t2_bob", "Bob", { choice: (card.correct + 1) % 4 }),
    ];
    const r = makeRoom({ phase: "reveal", round: 1, players });
    const { rerender } = render(<RoomScreen room={r} me="t2_bob" {...h} />);
    expect(screen.getByTestId("next-card-button")).toBeDisabled();
    expect(screen.getByTestId("next-card-button")).toHaveTextContent("Waiting for host…");
    expect(screen.getByText("Wrong")).toBeInTheDocument();
    expect(screen.getByTestId("room-round-results")).toHaveTextContent("✅ Alice · 100");
    expect(screen.getByTestId("room-round-results")).toHaveTextContent("❌ Bob · 0");
    rerender(<RoomScreen room={r} me="t2_host" {...h} />);
    expect(screen.getByTestId("next-card-button")).toBeEnabled();
  });

  it("ranks the final standings", () => {
    const players = [player("t2_host", "Alice", { score: 200 }), player("t2_bob", "Bob", { score: 400 })];
    render(<RoomScreen room={makeRoom({ phase: "final", round: 5, players })} me="t2_bob" {...handlers()} />);
    expect(screen.getByTestId("room-final")).toHaveTextContent(/#1 Bob.*400 pts.*#2 Alice.*200 pts/);
    expect(screen.queryByTestId("room-play-again")).not.toBeInTheDocument();
  });
});

describe("useRoomGame", () => {
  const mockFetch = vi.fn();
  const ok = (room: RoomState, me = "t2_host") => ({ ok: true, status: 200, json: () => Promise.resolve({ room, me }) });

  beforeEach(() => {
    globalThis.fetch = mockFetch;
    mockFetch.mockReset();
    rt.handlers.clear();
    rt.connected = false;
  });
  afterEach(() => vi.useRealTimers());

  it("creates a room, learns who it is, and subscribes to its own channel", async () => {
    mockFetch.mockResolvedValueOnce(ok(makeRoom()));
    const { result } = renderHook(() => useRoomGame());
    await act(async () => {
      await result.current.createRoom("ja2zh");
    });
    expect(mockFetch).toHaveBeenCalledWith("/api/rooms", expect.objectContaining({ method: "POST", body: '{"dir":"ja2zh"}' }));
    expect(result.current.me).toBe("t2_host");
    expect(result.current.room?.code).toBe("PARTY");
    expect([...rt.handlers.keys()]).toEqual(["room_PARTY_players"]);

    act(() => rt.handlers.get("room_PARTY_players")?.(makeRoom({ phase: "question", round: 1 })));
    expect(result.current.room?.phase).toBe("question");
    act(() => rt.handlers.get("room_PARTY_players")?.({ junk: true }));
    expect(result.current.room?.phase).toBe("question");
  });

  it("moves a promoted spectator to the players channel", async () => {
    const spectating = makeRoom({ players: [player("t2_host", "Alice"), player("t2_cara", "Cara", { role: "spectator" })] });
    mockFetch.mockResolvedValueOnce(ok(spectating, "t2_cara"));
    const { result } = renderHook(() => useRoomGame());
    await act(async () => {
      await result.current.joinRoom(" party ", "zh2ja");
    });
    expect(mockFetch.mock.calls[0]?.[0]).toBe("/api/rooms/PARTY/join");
    expect([...rt.handlers.keys()]).toEqual(["room_PARTY_spectators"]);
    act(() => rt.handlers.get("room_PARTY_spectators")?.(makeRoom({ players: [player("t2_host", "Alice"), player("t2_cara", "Cara")] })));
    expect([...rt.handlers.keys()]).toEqual(["room_PARTY_players"]);
  });

  it("surfaces server errors and polls only while realtime is down", async () => {
    mockFetch.mockResolvedValueOnce({ ok: false, status: 404, json: () => Promise.resolve({ message: "Room not found" }) });
    const { result } = renderHook(() => useRoomGame());
    await act(async () => {
      await result.current.joinRoom("NOPE1", "zh2ja");
    });
    expect(result.current.error).toBe("Room not found");
    expect(result.current.room).toBeNull();

    vi.useFakeTimers();
    mockFetch.mockResolvedValue(ok(makeRoom()));
    await act(async () => {
      await result.current.createRoom("zh2ja");
    });
    const calls = mockFetch.mock.calls.length;
    await act(async () => {
      await vi.advanceTimersByTimeAsync(ROOM_POLL_MS);
    });
    expect(mockFetch.mock.calls.length).toBe(calls + 1);
    expect(mockFetch.mock.calls.at(-1)?.[0]).toBe("/api/rooms/PARTY");

    rt.connected = true;
    await act(async () => {
      await vi.advanceTimersByTimeAsync(ROOM_POLL_MS * 2);
    });
    expect(mockFetch.mock.calls.length).toBe(calls + 1);

    vi.useRealTimers();
    act(() => result.current.leaveRoom());
    expect(result.current.room).toBeNull();
    await waitFor(() => expect(rt.handlers.size).toBe(0));
  });
});
