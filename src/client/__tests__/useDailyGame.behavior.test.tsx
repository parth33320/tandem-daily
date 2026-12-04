import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import { useDailyGame } from "../hooks/useDailyGame";
import { dealDailyCards } from "../lib/daily";
import { WORDS } from "../lib/words";
import { wordPool } from "@/shared/wordPool";
import { analyzeWordRadicals } from "@/shared/game/radicals";

const mockFetch = vi.fn();
globalThis.fetch = mockFetch;

const dailyPayload = (puzzleNumber = 1, seed = 12345) => ({
  type: "daily",
  puzzleNumber,
  seed: "2025-01-01",
  username: "testuser",
  streak: 0,
  alreadyPlayed: false,
  cards: dealDailyCards(puzzleNumber, "zh2ja", WORDS, seed),
  stats: {},
});

const okResponse = (body: unknown) => ({
  ok: true,
  json: () => Promise.resolve(body),
});

beforeEach(() => {
  vi.clearAllMocks();
  mockFetch.mockReset();
  // Prevent real intervals from being scheduled during hook tests.
  (window as unknown as { __TEST_PAUSE_TIMER__?: boolean }).__TEST_PAUSE_TIMER__ = true;
});

afterEach(() => {
  delete (window as unknown as { __TEST_PAUSE_TIMER__?: boolean }).__TEST_PAUSE_TIMER__;
  vi.useRealTimers();
});

describe("useDailyGame - daily fetch timeout", () => {
  it("stays in loading state until the 8000ms timeout, then falls back offline", async () => {
    vi.useFakeTimers();
    mockFetch.mockImplementation(
      (_url: string, init?: { signal?: AbortSignal }) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener("abort", () => reject(new Error("aborted")));
        })
    );

    const { result } = renderHook(() => useDailyGame("zh2ja"));

    // Before the 8s timeout the request is still in-flight (would already have
    // fallen back if the timeout were the old 1000ms value).
    await act(async () => {
      await vi.advanceTimersByTimeAsync(7000);
    });
    expect(result.current.loading).toBe(true);
    expect(result.current.daily).toBeNull();

    // Crossing 8000ms aborts the request and triggers the offline fallback.
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });
    expect(result.current.loading).toBe(false);
    expect(result.current.daily).not.toBeNull();
    expect(result.current.daily?.puzzleNumber).toBeGreaterThan(0);
  });
});

describe("useDailyGame - pending start queue", () => {
  it("queues the start until daily data resolves, then enters playing phase", async () => {
    let resolveFetch: ((value: unknown) => void) | null = null;
    mockFetch.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveFetch = resolve;
        })
    );

    const { result } = renderHook(() => useDailyGame("zh2ja"));

    act(() => {
      result.current.startGame(false);
    });

    // Daily has not loaded yet, so the game waits in the start phase.
    expect(result.current.pendingStartGame).toBe(true);
    expect(result.current.phase).toBe("start");

    await act(async () => {
      resolveFetch?.(okResponse(dailyPayload()));
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
      expect(result.current.phase).toBe("playing");
      expect(result.current.pendingStartGame).toBe(false);
    });
  });
});

describe("useDailyGame - nextCard end of game", () => {
  it("ends the game after the 5th card instead of restarting the timer", async () => {
    mockFetch.mockResolvedValue(okResponse(dailyPayload()));

    const { result } = renderHook(() => useDailyGame("zh2ja"));

    await waitFor(() => expect(result.current.loading).toBe(false));

    act(() => {
      result.current.startGame(false);
    });
    expect(result.current.phase).toBe("playing");

    // Advance to the last card (index 4).
    act(() => {
      for (let i = 0; i < 4; i++) result.current.nextCard();
    });
    expect(result.current.currentCard).toBe(4);
    expect(result.current.phase).toBe("playing");

    // Advancing past the last card ends the game.
    act(() => {
      result.current.nextCard();
    });
    expect(result.current.phase).toBe("ended");
  });
});

describe("useDailyGame - twentyQuestions direction-matched hint", () => {
  it("reveals the Chinese sentence (clues[1]) once in ja2zh mode", async () => {
    mockFetch.mockResolvedValue(okResponse(dailyPayload()));

    const { result } = renderHook(() => useDailyGame("ja2zh"));

    await waitFor(() => expect(result.current.loading).toBe(false));

    act(() => {
      result.current.startGame(false);
    });

    const expected = result.current.daily?.cards[0]?.word?.clues?.[1] ?? "";

    act(() => {
      result.current.useLifeline("twentyQuestions");
    });

    expect(result.current.lifelinesUsed.twentyQuestions).toBe(1);
    expect(result.current.showClues).toEqual([expected]);

    // Single-use: a second call is a no-op.
    act(() => {
      result.current.useLifeline("twentyQuestions");
    });
    expect(result.current.lifelinesUsed.twentyQuestions).toBe(1);
    expect(result.current.showClues).toEqual([expected]);
  });

  it("reveals the Japanese sentence (clues[0]) in zh2ja mode", async () => {
    mockFetch.mockResolvedValue(okResponse(dailyPayload()));

    const { result } = renderHook(() => useDailyGame("zh2ja"));

    await waitFor(() => expect(result.current.loading).toBe(false));

    act(() => {
      result.current.startGame(false);
    });

    const expected = result.current.daily?.cards[0]?.word?.clues?.[0] ?? "";

    act(() => {
      result.current.useLifeline("twentyQuestions");
    });

    expect(result.current.showClues).toEqual([expected]);
  });
});

describe("wordPool sentence hints", () => {
  it("has a [ja, zh] sentence pair with a blank and a radical for every word", () => {
    expect(wordPool.length).toBe(308);
    for (const w of wordPool) {
      expect(Array.isArray(w.clues)).toBe(true);
      expect(w.clues).toHaveLength(2);
      expect(w.clues[0]).toContain("_____");
      expect(w.clues[1]).toContain("_____");
      expect(w.radical).toBeDefined();
      expect(w.radical!.glyph.length).toBeGreaterThan(0);
      expect(w.radical!.position).toMatch(/^(left|right|top|bottom|whole|wrap-bl|inner-tr|wrap-tl|inner-br|surround|box|center)$/);
    }
  });

  it("audits all 308 words for valid character indices and non-contradictory radicals", () => {
    const FORBIDDEN_PAIRS: Array<[string, string]> = [
      ["夫", "女"], // 夫 (husband/man) is Radical 大/一, never 女 (woman)
    ];

    for (const w of wordPool) {
      const chars = Array.from(w.kanji);
      const parts = w.radical?.parts ?? [];
      expect(parts.length).toBeGreaterThan(0);

      for (const part of parts) {
        expect(part.charIndex).toBeGreaterThanOrEqual(0);
        expect(part.charIndex).toBeLessThan(chars.length);
        expect(part.icon.trim().length).toBeGreaterThan(0);
        expect(part.meaning.trim().length).toBeGreaterThan(0);
        expect(part.position).toMatch(/^(left|right|top|bottom|whole|wrap-bl|inner-tr|wrap-tl|inner-br|surround|box|center)$/);

        const targetChar = chars[part.charIndex] ?? "";
        for (const [ch, badGlyph] of FORBIDDEN_PAIRS) {
          if (targetChar === ch) {
            expect(part.glyph).not.toContain(badGlyph);
          }
        }
      }
    }
  });

  it("gives every character of every word at least one part", () => {
    for (const w of wordPool) {
      const covered = new Set((w.radical?.parts ?? []).map((p) => p.charIndex));
      Array.from(w.kanji).forEach((_, i) => expect(covered.has(i)).toBe(true));
    }
  });

  it("matches the shared analyzer, so the stored pool never drifts from radicals.ts", () => {
    for (const w of wordPool) {
      expect(w.radical).toEqual(analyzeWordRadicals(w.kanji));
    }
  });

  it("uses distinct ja/zh hints for at least some words", () => {
    const differing = wordPool.filter((w) => w.clues[0] !== w.clues[1]);
    expect(differing.length).toBeGreaterThan(0);
  });
});