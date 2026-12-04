// Property-based tests (fast-check): each property is checked against hundreds of
// generated inputs instead of a few hand-picked examples.
import { describe, it, expect } from "vitest";
import fc from "fast-check";
import { dealDailyCards } from "../lib/daily";
import { WORDS } from "../lib/words";
import { analyzeWordRadicals } from "@/shared/game/radicals";
import { resolveEffectiveDirection } from "../hooks/useDailyGame";
import { wordPool } from "@/shared/wordPool";
import type { Direction, OptionSet } from "@/shared/api";

const direction = fc.constantFrom<Direction>("zh2ja", "ja2zh", "en");
const puzzleNumber = fc.integer({ min: 1, max: 5000 });
// Real games always pass a seed now; `undefined` covers the deterministic daily hand.
const seed = fc.option(fc.integer({ min: 0, max: 0xffffffff }), { nil: undefined });

const norm = (s: string) => s.trim().toLowerCase();

function expectValidOptionSet(set: OptionSet, answer: string) {
  expect(set.options).toHaveLength(4);
  expect(new Set(set.options.map(norm)).size).toBe(4);
  expect(Number.isInteger(set.correct) && set.correct >= 0 && set.correct < 4).toBe(true);
  expect(set.options[set.correct]).toBe(answer);
  expect(set.drop).toHaveLength(2);
  expect(new Set(set.drop).size).toBe(2);
  for (const i of set.drop) {
    expect(i).toBeGreaterThanOrEqual(0);
    expect(i).toBeLessThan(4);
    expect(i).not.toBe(set.correct);
  }
}

describe("property: every dealt hand is playable", () => {
  it("deals 5 distinct words, a safe opener, and the right answer among 4 unique options in both languages", () => {
    fc.assert(
      fc.property(puzzleNumber, direction, seed, (n, dir, s) => {
        const cards = dealDailyCards(n, dir, WORDS, s);
        expect(cards).toHaveLength(5);
        expect(new Set(cards.map((c) => c.word.id)).size).toBe(5);
        expect(cards[0]?.word.relation).not.toBe("false");
        for (const card of cards) {
          expectValidOptionSet(card, card.word.ja);
          expectValidOptionSet(card.zh, card.word.zh);
        }
      }),
      { numRuns: 300 }
    );
  });

  it("is a pure function of its inputs", () => {
    fc.assert(
      fc.property(puzzleNumber, direction, fc.integer({ min: 0, max: 0xffffffff }), (n, dir, s) => {
        const ids = () => dealDailyCards(n, dir, WORDS, s).map((c) => c.word.id);
        expect(ids()).toEqual(ids());
      }),
      { numRuns: 100 }
    );
  });
});

// Characters from the real deck, plus arbitrary CJK Unified Ideographs the table has never seen.
const deckChars = [...new Set(wordPool.flatMap((w) => Array.from(w.kanji)))];
const cjkChar = fc.oneof(
  fc.constantFrom(...deckChars),
  fc.integer({ min: 0x4e00, max: 0x9fff }).map((cp) => String.fromCodePoint(cp))
);
const word = fc.array(cjkChar, { minLength: 1, maxLength: 6 }).map((cs) => cs.join(""));
// Every RadicalPosition that KanjiRadicalDisplay has a clip-path mask for.
const POSITIONS = [
  "left", "right", "top", "bottom", "whole",
  "wrap-bl", "inner-tr", "wrap-tl", "inner-br", "surround", "box", "center",
];

describe("property: analyzeWordRadicals covers every character", () => {
  it("gives every character at least one well-formed part, for any word", () => {
    fc.assert(
      fc.property(word, (w) => {
        const chars = Array.from(w);
        const info = analyzeWordRadicals(w);
        const covered = new Set(info.parts.map((p) => p.charIndex));
        chars.forEach((_, i) => expect(covered.has(i)).toBe(true));
        for (const p of info.parts) {
          expect(p.charIndex).toBeGreaterThanOrEqual(0);
          expect(p.charIndex).toBeLessThan(chars.length);
          expect(POSITIONS).toContain(p.position);
          expect(p.glyph.length).toBeGreaterThan(0);
          expect(p.icon.trim().length).toBeGreaterThan(0);
          expect(p.meaning.trim().length).toBeGreaterThan(0);
        }
        // Parts are listed in character order, so the pulse walks left to right.
        const order = info.parts.map((p) => p.charIndex);
        expect(order).toEqual([...order].sort((a, b) => a - b));
        // The top-level fields describe the first part.
        expect(info.charIndex).toBe(info.parts[0]?.charIndex);
        expect(info.glyph).toBe(info.parts[0]?.glyph);
      }),
      { numRuns: 500 }
    );
  });

  it("is deterministic and analyzes each character independently of its neighbours", () => {
    fc.assert(
      fc.property(word, word, (a, b) => {
        expect(analyzeWordRadicals(a)).toEqual(analyzeWordRadicals(a));
        // Concatenating two words never changes how either word's characters are split.
        const joined = analyzeWordRadicals(a + b);
        const offset = Array.from(a).length;
        const strip = (parts: typeof joined.parts, shift: number) =>
          parts.map(({ charIndex, ...rest }) => ({ ...rest, charIndex: charIndex - shift }));
        expect(strip(joined.parts.filter((p) => p.charIndex < offset), 0)).toEqual(analyzeWordRadicals(a).parts);
        expect(strip(joined.parts.filter((p) => p.charIndex >= offset), offset)).toEqual(analyzeWordRadicals(b).parts);
      }),
      { numRuns: 300 }
    );
  });

  it("has a real (non-fallback) radical for every character in the 308-word deck", () => {
    const fallback = wordPool.flatMap((w) => analyzeWordRadicals(w.kanji).parts).filter((p) => p.meaning === "ideograph");
    expect(fallback.map((p) => p.glyph)).toEqual([]);
  });
});

describe("property: I speak neither always resolves to a real language", () => {
  it("passes language modes through and maps en to zh2ja or ja2zh deterministically", () => {
    fc.assert(
      fc.property(direction, seed, fc.integer({ min: 0, max: 4 }), (dir, s, card) => {
        const d = resolveEffectiveDirection(dir, s, card);
        expect(["zh2ja", "ja2zh"]).toContain(d);
        if (dir !== "en") expect(d).toBe(dir);
        expect(resolveEffectiveDirection(dir, s, card)).toBe(d);
      }),
      { numRuns: 300 }
    );
  });
});
