import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import { useDailyGame, createRandomSeed, resolveEffectiveDirection } from "../hooks/useDailyGame";
import { dealDailyCards } from "../lib/daily";
import { WORDS } from "../lib/words";
import type { Direction } from "@/shared/api";

const mockFetch = vi.fn();
globalThis.fetch = mockFetch;

const pauseTimers = (on: boolean) =>
  on ? Reflect.set(window, "__TEST_PAUSE_TIMER__", true) : Reflect.deleteProperty(window, "__TEST_PAUSE_TIMER__");

let nextSeed = 1;

const okResponse = (body: unknown) => ({ ok: true, json: () => Promise.resolve(body) });

const dailyPayload = (overrides: Record<string, unknown> = {}) => ({
  type: "daily",
  puzzleNumber: 7,
  seed: "2025-01-07",
  username: "tester",
  streak: 2,
  alreadyPlayed: false,
  cards: dealDailyCards(7, "zh2ja", WORDS, 4242),
  stats: {},
  ...overrides,
});

async function startedHook(direction: Direction, practice = false) {
  const hook = renderHook(() => useDailyGame(direction));
  await waitFor(() => expect(hook.result.current.loading).toBe(false));
  act(() => {
    hook.result.current.startGame(practice);
  });
  return hook;
}

/** Advance to the first card whose JA and ZH correct indices differ. */
function goToDivergentCard(result: { current: ReturnType<typeof useDailyGame> }) {
  const cards = result.current.daily?.cards ?? [];
  const idx = cards.findIndex((c) => c.correct !== c.zh.correct);
  if (idx < 0) throw new Error("dealt hand has no card with differing ja/zh correct index");
  act(() => {
    for (let i = 0; i < idx; i++) result.current.nextCard();
  });
  const card = result.current.daily?.cards[idx];
  if (!card) throw new Error("missing card");
  return card;
}

beforeEach(() => {
  vi.clearAllMocks();
  mockFetch.mockReset();
  mockFetch.mockResolvedValue(okResponse(dailyPayload()));
  pauseTimers(true);
  // Fixed seed so every run deals the same hand.
  nextSeed = 123_456_789;
  vi.spyOn(crypto, "getRandomValues").mockImplementation((arr) => {
    if (arr instanceof Uint32Array) arr[0] = nextSeed;
    return arr;
  });
  vi.spyOn(Math, "random").mockReturnValue(0.123);
  vi.spyOn(Date, "now").mockReturnValue(1_700_000_000_000);
});

afterEach(() => {
  pauseTimers(false);
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("useDailyGame - direction-aware answers", () => {
  it("grades ja2zh answers against card.zh.correct", async () => {
    const { result } = await startedHook("ja2zh");
    const card = goToDivergentCard(result);

    await act(async () => {
      await result.current.selectAnswer(card.zh.correct);
    });
    expect(result.current.answers.at(-1)?.correct).toBe(true);
    expect(result.current.score).toBe(100);
  });

  it("marks the Japanese index wrong in ja2zh mode", async () => {
    const { result } = await startedHook("ja2zh");
    const card = goToDivergentCard(result);

    await act(async () => {
      await result.current.selectAnswer(card.correct);
    });
    expect(result.current.answers.at(-1)?.correct).toBe(false);
    expect(result.current.score).toBe(0);
  });

  it("grades zh2ja answers against card.correct", async () => {
    const { result } = await startedHook("zh2ja");
    const card = goToDivergentCard(result);

    await act(async () => {
      await result.current.selectAnswer(card.correct);
    });
    expect(result.current.answers.at(-1)?.correct).toBe(true);
  });

  it("ignores a second answer once the card is revealed", async () => {
    const { result } = await startedHook("zh2ja");
    const card = result.current.daily?.cards[0];
    if (!card) throw new Error("missing card");
    await act(async () => {
      await result.current.selectAnswer(card.correct);
    });
    await act(async () => {
      await result.current.selectAnswer((card.correct + 1) % 4);
    });
    expect(result.current.answers).toHaveLength(1);
  });
});

describe("useDailyGame - 50/50", () => {
  it.each([0, 0.4, 0.99])("never removes the ja2zh answer (random=%s)", async (r) => {
    const { result } = await startedHook("ja2zh");
    const card = goToDivergentCard(result);
    vi.mocked(Math.random).mockReturnValue(r);

    act(() => {
      result.current.useLifeline("fiftyFifty");
    });
    expect(result.current.eliminatedIndices).toHaveLength(2);
    expect(result.current.eliminatedIndices).not.toContain(card.zh.correct);
  });

  it("is single-use per card and resets on the next card", async () => {
    const { result } = await startedHook("zh2ja");
    act(() => {
      result.current.useLifeline("fiftyFifty");
    });
    const first = result.current.eliminatedIndices;
    vi.mocked(Math.random).mockReturnValue(0.9);
    act(() => {
      result.current.useLifeline("fiftyFifty");
    });
    expect(result.current.eliminatedIndices).toEqual(first);

    act(() => {
      result.current.nextCard();
    });
    expect(result.current.eliminatedIndices).toEqual([]);
    expect(result.current.lifelinesUsed.fiftyFifty).toBe(false);
  });
});

describe("useDailyGame - lifelines and scoring", () => {
  it("deducts each lifeline cost from a correct answer", async () => {
    const { result } = await startedHook("zh2ja");
    const card = result.current.daily?.cards[0];
    if (!card) throw new Error("missing card");

    act(() => {
      result.current.useLifeline("fiftyFifty"); // -20
      result.current.useLifeline("twentyQuestions"); // -15
      result.current.useLifeline("askSubreddit"); // -20
    });
    await act(async () => {
      await result.current.selectAnswer(card.correct);
    });
    expect(result.current.score).toBe(45);
  });

  it("X-Ray turns on the radical overlay only when the word has a radical", async () => {
    const { result } = await startedHook("zh2ja");
    expect(result.current.daily?.cards[0]?.word.radical).toBeDefined();
    act(() => {
      result.current.useLifeline("xray");
    });
    expect(result.current.showRadicalOverlay).toBe(true);
    expect(result.current.lifelinesUsed.xray).toBe(true);
  });

  it("Poll shows community stats once and is cleared by nextCard", async () => {
    const { result } = await startedHook("zh2ja");
    act(() => {
      result.current.useLifeline("askSubreddit");
    });
    expect(result.current.showCommunityStats).toBe(true);
    act(() => {
      result.current.nextCard();
    });
    expect(result.current.showCommunityStats).toBe(false);
    expect(result.current.lifelinesUsed.askSubreddit).toBe(false);
  });

  it("pauses the countdown for two seconds after a lifeline", async () => {
    const { result } = await startedHook("zh2ja");
    act(() => {
      result.current.useLifeline("askSubreddit");
    });
    expect(result.current.timerPaused).toBe(true);
  });
});

describe("useDailyGame - fresh hand every game", () => {
  it("deals new random cards on each start instead of reusing the daily hand", async () => {
    const hook = renderHook(() => useDailyGame("zh2ja"));
    await waitFor(() => expect(hook.result.current.loading).toBe(false));
    const served = hook.result.current.daily?.cards.map((c) => c.word.id);

    nextSeed = 1_111;
    act(() => {
      hook.result.current.startGame(false);
    });
    const first = hook.result.current.daily?.cards.map((c) => c.word.id);

    nextSeed = 2_987_654_321;
    act(() => {
      hook.result.current.startGame(true);
    });
    const second = hook.result.current.daily?.cards.map((c) => c.word.id);

    expect(first).toHaveLength(5);
    expect(new Set(first).size).toBe(5);
    expect(first).not.toEqual(served);
    expect(second).not.toEqual(first);
  });

  it("deals a fresh hand when the start was queued before /api/daily resolved", async () => {
    const payload = dailyPayload();
    let resolveFetch: ((v: unknown) => void) | undefined;
    mockFetch.mockReset();
    mockFetch.mockImplementation(() => new Promise((r) => (resolveFetch = r)));
    const { result } = renderHook(() => useDailyGame("ja2zh"));
    act(() => {
      result.current.startGame(false);
    });
    expect(result.current.pendingStartGame).toBe(true);
    await act(async () => {
      resolveFetch?.(okResponse(payload));
    });
    await waitFor(() => expect(result.current.phase).toBe("playing"));
    const dealt = result.current.daily?.cards.map((c) => c.word.id);
    expect(dealt).toHaveLength(5);
    expect(dealt).not.toEqual(payload.cards.map((c) => c.word.id));
  });

  it("createRandomSeed returns an unsigned 32-bit value and never 0", () => {
    nextSeed = 0xffffffff;
    expect(createRandomSeed()).toBe(4_294_967_295);
    nextSeed = 0;
    expect(createRandomSeed()).toBe(1);
  });

  it("seeds each game from crypto.getRandomValues", async () => {
    const { result } = await startedHook("zh2ja");
    expect(crypto.getRandomValues).toHaveBeenCalled();
    expect(result.current._practiceSeed).toBe(123_456_789);
  });
});

describe("resolveEffectiveDirection", () => {
  it("passes the language modes straight through", () => {
    expect(resolveEffectiveDirection("zh2ja", 5, 3)).toBe("zh2ja");
    expect(resolveEffectiveDirection("ja2zh", 5, 3)).toBe("ja2zh");
  });

  it("is deterministic per seed and card, and mixes both directions", () => {
    const seen = new Set<string>();
    for (let seed = 1; seed < 40; seed++) {
      for (let card = 0; card < 5; card++) {
        const d = resolveEffectiveDirection("en", seed, card);
        expect(d).toBe(resolveEffectiveDirection("en", seed, card));
        seen.add(d);
      }
    }
    expect(seen).toEqual(new Set(["zh2ja", "ja2zh"]));
  });

  it("produces many different 5-card patterns, not just alternation", () => {
    const patterns = new Set<string>();
    for (let seed = 1; seed < 200; seed++) {
      patterns.add([0, 1, 2, 3, 4].map((i) => resolveEffectiveDirection("en", seed, i)).join(","));
    }
    // 32 patterns exist; a parity-only mix would give just 2.
    expect(patterns.size).toBeGreaterThan(20);
    expect(resolveEffectiveDirection("en", undefined, 0)).toMatch(/^(zh2ja|ja2zh)$/);
  });
});

describe("useDailyGame - I speak neither (en) mode", () => {
  it("exposes the resolved direction and grades, 50/50s and hints against it on every card", async () => {
    const { result } = await startedHook("en");
    const seed = result.current._practiceSeed;
    const directions = new Set<string>();

    for (let i = 0; i < 5; i++) {
      const expected = resolveEffectiveDirection("en", seed, i);
      directions.add(expected);
      expect(result.current.effectiveDirection).toBe(expected);
      const card = result.current.daily?.cards[i];
      if (!card) throw new Error("missing card");
      const set = expected === "ja2zh" ? card.zh : card;

      act(() => {
        result.current.useLifeline("twentyQuestions");
        result.current.useLifeline("fiftyFifty");
      });
      expect(result.current.showClues).toEqual([card.word.clues?.[expected === "ja2zh" ? 1 : 0]]);
      expect(result.current.eliminatedIndices).not.toContain(set.correct);

      await act(async () => {
        await result.current.selectAnswer(set.correct);
      });
      expect(result.current.answers.at(-1)?.correct).toBe(true);
      act(() => {
        result.current.nextCard();
      });
    }
    // With this seed the 5 cards should not all share one direction.
    expect(directions.size).toBe(2);
  });

  it("re-rolls the per-card directions when Play Again picks a new seed", async () => {
    const { result } = await startedHook("en");
    const first = [0, 1, 2, 3, 4].map((i) => resolveEffectiveDirection("en", result.current._practiceSeed, i));
    nextSeed = 987_654_321;
    act(() => {
      result.current.startGame(true);
    });
    const second = [0, 1, 2, 3, 4].map((i) => resolveEffectiveDirection("en", result.current._practiceSeed, i));
    expect(result.current._practiceSeed).toBe(987_654_321);
    expect(second).not.toEqual(first);
  });
});

describe("useDailyGame - changing direction", () => {
  it.each(["ja2zh", "en"] as const)(
    "does not refetch /api/daily and keep the dealt hand when switching to %s",
    async (next) => {
      const hook = renderHook(({ dir }: { dir: Direction }) => useDailyGame(dir), {
        initialProps: { dir: "zh2ja" },
      });
      await waitFor(() => expect(hook.result.current.loading).toBe(false));
      const served = hook.result.current.daily?.cards.map((c) => c.word.id);

      // GameScreen sets the direction and starts in the same click.
      hook.rerender({ dir: next });
      act(() => {
        hook.result.current.startGame(false);
      });
      const dealt = hook.result.current.daily?.cards.map((c) => c.word.id);

      // Let any (formerly buggy) refetch resolve.
      await act(async () => {
        await Promise.resolve();
        await Promise.resolve();
      });
      const dailyCalls = mockFetch.mock.calls.filter(([url]) => url === "/api/daily");
      expect(dailyCalls).toHaveLength(1);
      expect(hook.result.current.daily?.cards.map((c) => c.word.id)).toEqual(dealt);
      expect(dealt).not.toEqual(served);
    }
  );
});

describe("useDailyGame - restarting", () => {
  it("resets score, answers and lifelines when a new game starts", async () => {
    const { result } = await startedHook("zh2ja");
    const card = result.current.daily?.cards[0];
    if (!card) throw new Error("missing card");
    act(() => {
      result.current.useLifeline("xray");
    });
    await act(async () => {
      await result.current.selectAnswer(card.correct);
    });
    act(() => {
      result.current.startGame(true);
    });
    expect(result.current.score).toBe(0);
    expect(result.current.answers).toEqual([]);
    expect(result.current.revealed).toBe(false);
    expect(result.current.lifelinesUsed.xray).toBe(false);
    expect(result.current.practiceMode).toBe(true);
  });

  it("resetGame returns to the start phase", async () => {
    const { result } = await startedHook("zh2ja");
    act(() => {
      result.current.resetGame();
    });
    expect(result.current.phase).toBe("start");
    expect(result.current.currentCard).toBe(0);
  });
});

describe("useDailyGame - server calls", () => {
  it("submits the score with puzzle number, answers and direction", async () => {
    const { result } = await startedHook("ja2zh");
    mockFetch.mockResolvedValueOnce(okResponse({ type: "score", score: 100, streak: 3 }));
    await act(async () => {
      await result.current.submitScore();
    });
    const call = mockFetch.mock.calls.find(([url]) => url === "/api/score");
    expect(call).toBeDefined();
    const body = JSON.parse(String(call?.[1]?.body));
    expect(body).toMatchObject({ puzzleNumber: 7, score: 0, answers: [], direction: "ja2zh" });
    expect(result.current.score).toBe(100);
  });

  it("skips score submission in practice mode", async () => {
    const { result } = await startedHook("zh2ja", true);
    await act(async () => {
      await result.current.submitScore();
    });
    expect(mockFetch.mock.calls.some(([url]) => url === "/api/score")).toBe(false);
  });

  it("reports share success", async () => {
    const { result } = await startedHook("zh2ja");
    mockFetch.mockResolvedValueOnce(okResponse({ type: "share", commentId: "c1", ok: true }));
    const onStatus = vi.fn();
    await act(async () => {
      await result.current.shareScore(onStatus);
    });
    expect(onStatus.mock.calls).toEqual([["loading"], ["success"]]);
    const call = mockFetch.mock.calls.find(([url]) => url === "/api/share");
    // Only the result is sent; the server supplies puzzle number, streak and the /500.
    expect(JSON.parse(String(call?.[1]?.body))).toEqual({ score: 0, emoji: "" });
  });

  it("shows the server's reason when sharing is refused", async () => {
    const { result } = await startedHook("zh2ja");
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 401,
      json: () => Promise.resolve({ type: "share", commentId: "", ok: false, error: "Log in to Reddit to share your score" }),
    });
    const onStatus = vi.fn();
    await act(async () => {
      await result.current.shareScore(onStatus);
    });
    expect(onStatus).toHaveBeenLastCalledWith("error", "Log in to Reddit to share your score");
  });

  it("reports the server's share error message", async () => {
    const { result } = await startedHook("zh2ja");
    mockFetch.mockResolvedValueOnce(okResponse({ type: "share", commentId: "", ok: false, error: "nope" }));
    const onStatus = vi.fn();
    await act(async () => {
      await result.current.shareScore(onStatus);
    });
    expect(onStatus).toHaveBeenLastCalledWith("error", "nope");
  });

  it("reports an HTTP failure when sharing", async () => {
    const { result } = await startedHook("zh2ja");
    mockFetch.mockResolvedValueOnce({ ok: false, status: 500, json: () => Promise.resolve({}) });
    const onStatus = vi.fn();
    await act(async () => {
      await result.current.shareScore(onStatus);
    });
    expect(onStatus).toHaveBeenLastCalledWith("error", "HTTP 500");
  });

  it("falls back to an offline hand when /api/daily errors", async () => {
    mockFetch.mockReset();
    mockFetch.mockResolvedValue({ ok: false, status: 503, json: () => Promise.resolve({}) });
    const { result } = renderHook(() => useDailyGame("zh2ja"));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.daily?.username).toBe("local");
    expect(result.current.daily?.cards).toHaveLength(5);
    expect(result.current.error).toBeNull();
  });
});

describe("useDailyGame - countdown", () => {
  it("reveals the card when the 15s timer runs out", async () => {
    pauseTimers(false);
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval", "setTimeout", "clearTimeout"] });
    const { result } = renderHook(() => useDailyGame("zh2ja"));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });
    expect(result.current.loading).toBe(false);
    act(() => {
      result.current.startGame(false);
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(16_000);
    });
    expect(result.current.revealed).toBe(true);
    expect(result.current.timer).toBe(0);
  });

  it("does not expire while the timer is switched off", async () => {
    pauseTimers(false);
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval", "setTimeout", "clearTimeout"] });
    const { result } = renderHook(() => useDailyGame("zh2ja"));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });
    act(() => {
      result.current.startGame(false);
    });
    act(() => {
      result.current.toggleTimer();
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(20_000);
    });
    expect(result.current.revealed).toBe(false);
    expect(result.current.timerEnabled).toBe(false);
  });
});
