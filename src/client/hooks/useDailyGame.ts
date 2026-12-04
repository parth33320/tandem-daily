/* eslint-disable react-hooks/set-state-in-effect -- game state is intentionally synced from async fetch and timer effects */
import { useState, useEffect, useCallback, useRef } from "react";
import type { DailyResponse, Direction, ScoreResponse, ShareResponse } from "@/shared/api";
import { dealDailyCards, getTodaysPuzzleNumber, getTodaysSeed } from "@/lib/daily";
import { WORDS } from "@/lib/words";

interface LifelinesUsed {
  fiftyFifty: boolean;
  xray: boolean;
  twentyQuestions: number;
  askSubreddit: boolean;
}

interface UseDailyGameState {
  loading: boolean;
  error: string | null;
  daily: DailyResponse | null;
  currentCard: number;
  score: number;
  answers: { cardIdx: number; choiceIdx: number; correct: boolean }[];
  usedHints: string[];
  revealed: boolean;
  eliminatedIndices: number[];
  phase: "start" | "playing" | "revealed" | "ended";
  timer: number;
  timerPaused: boolean;
  timerPausedUntil: number;
  timerEnabled: boolean;
  lifelinesUsed: LifelinesUsed;
  showRadicalOverlay: boolean;
  showClues: string[];
  showCommunityStats: boolean;
  practiceMode: boolean;
  _practiceSeed: number | undefined;
  pendingStartGame: boolean;
  pendingPractice: boolean;
}

const BASE_POINTS = 100;
const HINT_COSTS: Record<string, number> = { eliminate: 20 };
const LIFELINE_COSTS: Record<keyof LifelinesUsed, number> = {
  fiftyFifty: 20,
  xray: 20,
  twentyQuestions: 15,
  askSubreddit: 20,
};
const MAX_TWENTY_QUESTIONS = 1;
const TIMER_DURATION = 15;
const LIFELINE_PAUSE_MS = 2000;
const DAILY_FETCH_TIMEOUT_MS = 8000;

const getActiveOptionSet = (card: NonNullable<DailyResponse["cards"][number]>, dir: Direction) =>
  dir === "ja2zh" ? card.zh : { options: card.options, correct: card.correct, drop: card.drop };
/** "I speak neither" (en) plays each card as zh2ja or ja2zh, chosen from the game seed. */
export function resolveEffectiveDirection(
  dir: Direction,
  seed: number | undefined,
  cardIdx: number
): "zh2ja" | "ja2zh" {
  if (dir === "zh2ja" || dir === "ja2zh") return dir;
  let x = ((seed ?? 1) ^ Math.imul(cardIdx + 1, 2654435761)) >>> 0;
  // murmur3 fmix32: without it the low bit is just seed^cardIdx parity, giving only
  // two possible zh/ja patterns for a whole game.
  x ^= x >>> 16;
  x = Math.imul(x, 0x85ebca6b);
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35);
  x ^= x >>> 16;
  return ((x >>> 0) & 1) === 0 ? "zh2ja" : "ja2zh";
}

export function createRandomSeed(): number {
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return ((buf[0] ?? 0) >>> 0) || 1;
  }
  return ((Math.floor(Math.random() * 0xffffffff) ^ Date.now()) >>> 0) || 1;
}

export function useDailyGame(direction: Direction) {
  const [state, setState] = useState<UseDailyGameState>({
    loading: true,
    error: null,
    daily: null,
    currentCard: 0,
    score: 0,
    answers: [],
    usedHints: [],
    revealed: false,
    eliminatedIndices: [],
    phase: "start",
    timer: TIMER_DURATION,
    timerPaused: false,
    timerPausedUntil: 0,
    timerEnabled: true,
    lifelinesUsed: { fiftyFifty: false, xray: false, twentyQuestions: 0, askSubreddit: false },
    showRadicalOverlay: false,
    showClues: [],
    showCommunityStats: false,
    practiceMode: false,
    _practiceSeed: undefined,
    pendingStartGame: false,
    pendingPractice: false,
  });

  const timerRef = useRef<number | null>(null);
  const pauseTimeoutRef = useRef<number | null>(null);
  const stateRef = useRef(state);
  const directionRef = useRef(direction);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  /** The zh2ja/ja2zh direction the current card is played in (en resolves per card). */
  const currentEffectiveDirection = useCallback(
    () =>
      resolveEffectiveDirection(directionRef.current, stateRef.current._practiceSeed, stateRef.current.currentCard),
    []
  );

  const clearTimers = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (pauseTimeoutRef.current) {
      clearTimeout(pauseTimeoutRef.current);
      pauseTimeoutRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    clearTimers();
    setState((s) => ({ ...s, timer: TIMER_DURATION, timerPaused: false, timerPausedUntil: 0 }));
    if (!stateRef.current.timerEnabled) return;
    if ((window as unknown as { __TEST_PAUSE_TIMER__?: boolean }).__TEST_PAUSE_TIMER__) return;
    timerRef.current = window.setInterval(() => {
      setState((s) => {
        if (s.timerPaused || s.revealed || s.phase !== "playing" || !s.timerEnabled) return s;
        const next = s.timer - 1;
        if (next <= 0) {
          if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
          }
          return { ...s, timer: 0, revealed: true };
        }
        return { ...s, timer: next };
      });
    }, 1000);
  }, [clearTimers]);

  const fetchDaily = useCallback(async () => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), DAILY_FETCH_TIMEOUT_MS);
    try {
      const res = await fetch("/api/daily", { signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: DailyResponse = await res.json();
      if (data.type !== "daily") throw new Error("Unexpected response");
      setState((s) => ({ ...s, daily: data, loading: false, error: null }));
    } catch (err) {
      console.warn("Daily API unavailable, using offline fallback", err);
      const puzzleNumber = getTodaysPuzzleNumber();
      const daily: DailyResponse = {
        type: "daily",
        puzzleNumber,
        seed: getTodaysSeed(),
        username: "local",
        streak: 0,
        alreadyPlayed: false,
        cards: dealDailyCards(puzzleNumber, directionRef.current, WORDS),
        stats: {},
      };
      setState((s) => ({ ...s, daily, loading: false, error: null }));
    } finally {
      window.clearTimeout(timeoutId);
    }
  }, []);

  useEffect(() => {
    void fetchDaily();
  }, [fetchDaily]);

  useEffect(() => {
    if (state.pendingStartGame && state.daily) {
      const seed = state._practiceSeed;
      const practice = state.pendingPractice;
      const newCards = dealDailyCards(state.daily.puzzleNumber, directionRef.current, WORDS, seed ?? Date.now());
      setState((s) => ({
        ...s,
        daily: s.daily ? { ...s.daily, cards: newCards } : s.daily,
        phase: "playing",
        currentCard: 0,
        score: 0,
        answers: [],
        usedHints: [],
        revealed: false,
        eliminatedIndices: [],
        lifelinesUsed: { fiftyFifty: false, xray: false, twentyQuestions: 0, askSubreddit: false },
        showRadicalOverlay: false,
        showClues: [],
        showCommunityStats: false,
        practiceMode: practice,
        _practiceSeed: seed,
        pendingStartGame: false,
        pendingPractice: false,
      }));
      window.setTimeout(startTimer, 0);
    }
  }, [state.daily, state.pendingStartGame, state.pendingPractice, state._practiceSeed, startTimer]);

  const pauseTimer = useCallback((duration = LIFELINE_PAUSE_MS) => {
    setState((s) => ({ ...s, timerPaused: true, timerPausedUntil: Date.now() + duration }));
    if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    pauseTimeoutRef.current = window.setTimeout(() => {
      setState((s) => ({ ...s, timerPaused: false, timerPausedUntil: 0 }));
    }, duration);
  }, []);

  const startGame = useCallback(
    (practice = false) => {
      clearTimers();
      const seed = createRandomSeed();
      setState((s) => {
        if (s.daily) {
          const newCards = dealDailyCards(s.daily.puzzleNumber, directionRef.current, WORDS, seed);
          return {
            ...s,
            phase: "playing",
            currentCard: 0,
            score: 0,
            answers: [],
            usedHints: [],
            revealed: false,
            eliminatedIndices: [],
            lifelinesUsed: { fiftyFifty: false, xray: false, twentyQuestions: 0, askSubreddit: false },
            showRadicalOverlay: false,
            showClues: [],
            showCommunityStats: false,
            practiceMode: practice,
            _practiceSeed: seed,
            pendingStartGame: false,
            pendingPractice: false,
            daily: { ...s.daily, cards: newCards },
          };
        }
        return {
          ...s,
          pendingStartGame: true,
          pendingPractice: practice,
          _practiceSeed: seed,
        };
      });
      window.setTimeout(startTimer, 0);
    },
    [clearTimers, startTimer]
  );

  const calculateRoundPoints = useCallback(
    (correct: boolean, usedHints: string[], lifelinesUsed: LifelinesUsed) => {
      if (!correct) return 0;
      let points = BASE_POINTS;
      for (const h of usedHints) points -= HINT_COSTS[h] || 0;
      for (const [key, count] of Object.entries(lifelinesUsed)) {
        if (key === "twentyQuestions") {
          points -= (count as number) * LIFELINE_COSTS.twentyQuestions;
        } else if (lifelinesUsed[key as keyof LifelinesUsed]) {
          points -= LIFELINE_COSTS[key as keyof LifelinesUsed];
        }
      }
      return Math.max(0, points);
    },
    []
  );

  const selectAnswer = useCallback(
    async (choiceIdx: number) => {
      const { daily, currentCard, usedHints, lifelinesUsed, revealed } = stateRef.current;
      if (!daily || revealed) return;

      clearTimers();
      const card = daily.cards[currentCard];
      if (!card) return;
      const activeSet = getActiveOptionSet(card, currentEffectiveDirection());
      const correct = choiceIdx === activeSet.correct;
      const points = calculateRoundPoints(correct, usedHints, lifelinesUsed);

      setState((s) => ({
        ...s,
        revealed: true,
        score: s.score + points,
        answers: [...s.answers, { cardIdx: s.currentCard, choiceIdx, correct }],
      }));
    },
    [clearTimers, calculateRoundPoints, currentEffectiveDirection]
  );

  const useHint = useCallback((hint: "eliminate") => {
    const { daily, currentCard, usedHints } = stateRef.current;
    if (!daily || usedHints.includes(hint)) return;

    const card = daily.cards[currentCard];
    if (!card) return;
    if (hint === "eliminate") {
      const activeSet = getActiveOptionSet(card, currentEffectiveDirection());
      const wrong = [0, 1, 2, 3].filter((i) => i !== activeSet.correct);
      const keep = wrong[Math.floor(Math.random() * wrong.length)];
      const newEliminated = wrong.filter((i) => i !== keep);
      setState((s) => ({
        ...s,
        usedHints: [...s.usedHints, hint],
        eliminatedIndices: newEliminated,
      }));
    }
  }, [currentEffectiveDirection]);

  const useLifeline = useCallback(
    (type: "fiftyFifty" | "xray" | "twentyQuestions" | "askSubreddit") => {
      const { daily, currentCard, lifelinesUsed } = stateRef.current;
      if (!daily) return;

      const card = daily.cards[currentCard];
      if (!card) return;

      if (type === "fiftyFifty") {
        if (lifelinesUsed.fiftyFifty) return;
        const activeSet = getActiveOptionSet(card, currentEffectiveDirection());
      const wrong = [0, 1, 2, 3].filter((i) => i !== activeSet.correct);
        const keep = wrong[Math.floor(Math.random() * wrong.length)];
        const newEliminated = wrong.filter((i) => i !== keep);
        setState((s) => ({
          ...s,
          lifelinesUsed: { ...s.lifelinesUsed, fiftyFifty: true },
          eliminatedIndices: newEliminated,
        }));
        pauseTimer();
      } else if (type === "xray") {
        if (lifelinesUsed.xray || !card.word.radical) return;
        setState((s) => ({
          ...s,
          lifelinesUsed: { ...s.lifelinesUsed, xray: true },
          showRadicalOverlay: true,
        }));
        pauseTimer();
      } else if (type === "twentyQuestions") {
        if (lifelinesUsed.twentyQuestions >= MAX_TWENTY_QUESTIONS) return;
        const hintIdx = currentEffectiveDirection() === "ja2zh" ? 1 : 0;
        const sentence = card.word.clues?.[hintIdx] || card.word.clues?.[0] || "";
        setState((s) => ({
          ...s,
          lifelinesUsed: { ...s.lifelinesUsed, twentyQuestions: 1 },
          showClues: sentence ? [sentence] : [],
        }));
        pauseTimer();
      } else if (type === "askSubreddit") {
        if (lifelinesUsed.askSubreddit) return;
        setState((s) => ({
          ...s,
          lifelinesUsed: { ...s.lifelinesUsed, askSubreddit: true },
          showCommunityStats: true,
        }));
        pauseTimer();
      }
    },
    [pauseTimer, currentEffectiveDirection]
  );

  const toggleTimer = useCallback(() => {
    const nextEnabled = !stateRef.current.timerEnabled;
    stateRef.current = { ...stateRef.current, timerEnabled: nextEnabled };
    setState((s) => ({ ...s, timerEnabled: nextEnabled }));
    if (!nextEnabled) {
      clearTimers();
    } else {
      window.setTimeout(startTimer, 0);
    }
  }, [clearTimers, startTimer]);

  const submitScore = useCallback(async () => {
    const { daily, score, answers, practiceMode } = stateRef.current;
    if (!daily || practiceMode) return;

    try {
      const res = await fetch("/api/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          puzzleNumber: daily.puzzleNumber,
          score,
          answers,
          direction: directionRef.current,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: ScoreResponse = await res.json();
      if (data.type === "score") {
        setState((s) => ({ ...s, score: data.score }));
      }
    } catch (err) {
      console.error("Failed to submit score", err);
    }
  }, []);

  const shareScore = useCallback(
    async (onStatus?: (status: "loading" | "success" | "error", error?: string) => void) => {
      const { daily, score, answers } = stateRef.current;
      const streak = daily?.streak ?? 0;
      if (!daily) return;

      onStatus?.("loading");
      const emoji = answers.map((a) => (a.correct ? "🟩" : "🟥")).join("");
      try {
        const res = await fetch("/api/share", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ puzzleNumber: daily.puzzleNumber, score, maxScore: 5, streak, emoji }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: ShareResponse = await res.json();
        if (data.ok) {
          onStatus?.("success");
        } else {
          onStatus?.("error", data.error || "Share failed");
        }
      } catch (err) {
        console.error("Failed to share score", err);
        onStatus?.("error", err instanceof Error ? err.message : "Share failed");
      }
    },
    []
  );

  const resetGame = useCallback(() => {
    clearTimers();
    setState((s) => ({
      ...s,
      phase: "start",
      currentCard: 0,
      score: 0,
      answers: [],
      usedHints: [],
      revealed: false,
      eliminatedIndices: [],
      timer: TIMER_DURATION,
      timerPaused: false,
      timerPausedUntil: 0,
      timerEnabled: true,
      lifelinesUsed: { fiftyFifty: false, xray: false, twentyQuestions: 0, askSubreddit: false },
      showRadicalOverlay: false,
      showClues: [],
      showCommunityStats: false,
      practiceMode: false,
    }));
  }, [clearTimers]);

  const nextCard = useCallback(() => {
    clearTimers();
    let reachedEnd = false;
    setState((s) => {
      const next = s.currentCard + 1;
      if (next >= 5) {
        reachedEnd = true;
        return { ...s, phase: "ended", revealed: false };
      }
      return {
        ...s,
        currentCard: next,
        revealed: false,
        usedHints: [],
        eliminatedIndices: [],
        lifelinesUsed: { fiftyFifty: false, xray: false, twentyQuestions: 0, askSubreddit: false },
        showRadicalOverlay: false,
        showClues: [],
        showCommunityStats: false,
      };
    });
    if (!reachedEnd) {
      window.setTimeout(startTimer, 0);
    }
  }, [clearTimers, startTimer]);

  useEffect(() => {
    if (stateRef.current.daily) {
      void fetchDaily();
    }
  }, [direction, fetchDaily]);

  useEffect(() => {
    if (state.phase === "playing" && !state.revealed) {
      startTimer();
    } else {
      clearTimers();
    }
    return clearTimers;
  }, [state.phase, state.revealed, startTimer, clearTimers]);

  useEffect(() => clearTimers, [clearTimers]);

  return {
    ...state,
    effectiveDirection: resolveEffectiveDirection(direction, state._practiceSeed, state.currentCard),
    fetchDaily,
    startGame,
    selectAnswer,
    useHint,
    useLifeline,
    toggleTimer,
    submitScore,
    shareScore,
    resetGame,
    nextCard,
  };
}
