import { describe, it, expect } from "vitest";
import { WORDS, splitMeaning, toWord, validateWord, hash, fromRow, personalFact, WORD_ROWS } from "../lib/words";
import { optionSet, setFor, dealWord, dealRound, similarity, similaritySentence } from "../lib/content";
import { pointsFor, eliminated } from "../lib/hints";
import { getPuzzleNumber, getDailySeed, dealDailyCards } from "../lib/daily";
import { wordPool } from "@/shared/wordPool";

describe("words", () => {
  it("splits JP/ZH meanings and keeps shared meanings identical", () => {
    expect(splitMeaning("JP: letter; ZH: toilet paper.")).toEqual({ ja: "letter", zh: "toilet paper" });
    expect(splitMeaning("sea.")).toEqual({ ja: "sea", zh: "sea" });
  });

  it("maps pool relations and keeps clues and radicals", () => {
    const p = wordPool[0];
    if (!p) throw new Error("empty pool");
    const w = toWord(p);
    expect(w.id).toBe(p.id);
    expect(w.form).toBe(p.kanji);
    expect(["true", "false", "partial"]).toContain(w.relation);
    expect(w.clues).toEqual(p.clues);
    expect(w.radical).toEqual(p.radical);
    expect(w.facts).toEqual([p.fun_fact]);
  });

  it("has unique ids across the converted word list", () => {
    expect(new Set(WORDS.map((w) => w.id)).size).toBe(WORDS.length);
  });

  it("hash is stable and non-negative", () => {
    expect(hash("abc")).toBe(hash("abc"));
    expect(hash("abc")).not.toBe(hash("abd"));
    expect(hash("anything")).toBeGreaterThanOrEqual(0);
  });

  it("round-trips a WordRow through fromRow", () => {
    const row = WORD_ROWS[0];
    if (!row) throw new Error("no rows");
    const w = fromRow(row);
    expect(w.form).toBe(row.form);
    expect(w.ja).toBe(row.meaning_ja);
    expect(w.facts.length).toBe(1);
  });

  it("personalFact picks one of the word's facts", () => {
    const w = WORDS[0];
    if (!w) throw new Error("no words");
    expect(w.facts).toContain(personalFact(w, "player", 2));
  });

  describe("validateWord", () => {
    const valid = {
      form: "手紙",
      reading: "tegami",
      pinyin: "shǒuzhǐ",
      meaning_ja: "letter",
      meaning_zh: "toilet paper",
      relation: "false",
    };

    it("accepts a well-formed false friend", () => {
      expect(validateWord(valid)).toEqual({});
    });

    it("requires fields unless validating a partial update", () => {
      expect(validateWord({})).toMatchObject({ form: "Required.", reading: "Required." });
      expect(validateWord({}, true)).toEqual({});
    });

    it("rejects non-CJK forms and mismatched relations", () => {
      expect(validateWord({ ...valid, form: "abc" }).form).toBeDefined();
      expect(validateWord({ ...valid, relation: "true" }).meaning_zh).toMatch(/same meaning/);
      expect(validateWord({ ...valid, meaning_zh: "letter" }).meaning_zh).toMatch(/different meanings/);
    });
  });
});

describe("content", () => {
  it("optionSet puts the answer at the correct index among 4 unique options", () => {
    const pool = ["a", "b", "c", "d", "e", "f"];
    for (let n = 0; n < 20; n++) {
      const set = optionSet("answer", null, pool, n, "ja");
      expect(set.options).toHaveLength(4);
      expect(set.options[set.correct]).toBe("answer");
      expect(new Set(set.options.map((o) => o.toLowerCase())).size).toBe(4);
      expect(set.drop).toHaveLength(2);
      expect(set.drop).not.toContain(set.correct);
    }
  });

  it("optionSet always includes the trap distractor", () => {
    const set = optionSet("letter", "toilet paper", ["x", "y", "z", "w"], 3, "ja");
    expect(set.options).toContain("toilet paper");
  });

  it("setFor picks the Chinese option set for ja2zh", () => {
    const card = dealRound(5);
    expect(setFor(card, "ja2zh")).toBe(card.zh);
    expect(setFor(card, "zh2ja").options).toBe(card.options);
  });

  it("dealWord uses the other language's meaning as a trap for false friends", () => {
    const ff = WORDS.find((w) => w.relation === "false");
    if (!ff) throw new Error("no false friend in pool");
    const card = dealWord(ff, WORDS, 1);
    expect(card.options[card.correct]).toBe(ff.ja);
    expect(card.zh.options[card.zh.correct]).toBe(ff.zh);
    if (ff.ja.toLowerCase() !== ff.zh.toLowerCase()) {
      expect(card.options).toContain(ff.zh);
      expect(card.zh.options).toContain(ff.ja);
    }
  });

  it("dealRound avoids listed ids", () => {
    const first = dealRound(0);
    const next = dealRound(0, [first.word.id]);
    expect(next.word.id).not.toBe(first.word.id);
  });

  it("similarity counts relations and describes them", () => {
    const m = similarity([{ relation: "true" }, { relation: "false" }, { relation: "partial" }, { relation: "true" }]);
    expect(m).toEqual({ total: 4, same: 2, partial: 1, different: 1, pct: 50 });
    expect(similaritySentence(m)).toBe(
      "Of the 4 words you saw, 2 meant the same in Chinese and Japanese, 1 was a half friend and 1 was a false friend."
    );
    expect(similarity([]).pct).toBe(0);
  });
});

describe("hints", () => {
  it("charges each hint kind once", () => {
    expect(pointsFor([])).toBe(100);
    expect(pointsFor(["eliminate", "eliminate"])).toBe(80);
    expect(pointsFor(["eliminate", "example", "category"])).toBe(0);
  });

  it("eliminates two wrong options deterministically", () => {
    const a = eliminated("code", 1, 2);
    expect(a).toHaveLength(2);
    expect(a).not.toContain(2);
    expect(eliminated("code", 1, 2)).toEqual(a);
  });
});

describe("daily", () => {
  it("numbers puzzles from 2025-01-01", () => {
    expect(getPuzzleNumber(new Date("2025-01-01T12:00:00Z"))).toBe(1);
    expect(getPuzzleNumber(new Date("2025-01-31T00:00:00Z"))).toBe(31);
    expect(getDailySeed(new Date("2025-03-04T23:00:00Z"))).toBe("2025-03-04");
  });

  it("deals 5 distinct words with a non-false-friend opener for any seed", () => {
    for (const seed of [undefined, 1, 99, 123456]) {
      const cards = dealDailyCards(10, "zh2ja", WORDS, seed);
      expect(cards).toHaveLength(5);
      expect(new Set(cards.map((c) => c.word.id)).size).toBe(5);
      expect(cards[0]?.word.relation).not.toBe("false");
    }
  });

  it("spreads seeded hands across the pool, including seed 0", () => {
    const openers = new Set<number>();
    for (let seed = 0; seed < 60; seed++) {
      const cards = dealDailyCards(1, "zh2ja", WORDS, seed);
      expect(new Set(cards.map((c) => c.word.id)).size).toBe(5);
      openers.add(cards[0]?.word.id ?? -1);
    }
    // 60 consecutive seeds should give many different opening words.
    expect(openers.size).toBeGreaterThan(30);
  });

  it("deals the same daily hand when no seed is given", () => {
    const a = dealDailyCards(3, "zh2ja", WORDS).map((c) => c.word.id);
    const b = dealDailyCards(3, "zh2ja", WORDS).map((c) => c.word.id);
    expect(a).toEqual(b);
  });
});

describe("wordPool radical parts", () => {
  const POSITIONS = ["left", "right", "top", "bottom", "whole", "wrap-bl", "inner-tr", "wrap-tl", "inner-br", "surround", "box", "center"];

  it("every part has a glyph, icon, meaning and valid position", () => {
    for (const w of wordPool) {
      const r = w.radical;
      if (!r) continue;
      expect(r.charIndex).toBeGreaterThanOrEqual(0);
      expect(r.charIndex).toBeLessThan(Array.from(w.kanji).length);
      for (const p of r.parts ?? []) {
        expect(p.glyph.length).toBeGreaterThan(0);
        expect(p.icon.length).toBeGreaterThan(0);
        expect(p.meaning.length).toBeGreaterThan(0);
        expect(POSITIONS).toContain(p.position);
      }
    }
  });

  it("uses the hand-authored halves for 海", () => {
    const w = wordPool.find((x) => x.radical && x.kanji[x.radical.charIndex] === "海");
    if (!w) return; // 海 is not in the pool
    expect(w.radical?.parts?.map((p) => p.glyph)).toEqual(["氵", "毎"]);
    expect(w.radical?.parts?.map((p) => p.position)).toEqual(["left", "right"]);
  });

  it("never adds a synthetic pill that repeats the whole character", () => {
    for (const w of wordPool) {
      for (const p of w.radical?.parts ?? []) {
        expect(p.meaning).not.toBe("core component");
        // A part may only equal its own character when it lights up the whole glyph (車, 父),
        // or when it is the synthetic inner-body pulse (meaning "character body").
        if (p.glyph === Array.from(w.kanji)[p.charIndex] && p.meaning !== "character body")
          expect(p.position).toBe("whole");
      }
    }
  });

  it("splits hand-authored characters into both halves and pulses single radicals alone", () => {
    const partsAt = (kanji: string, ch: string) => {
      const w = wordPool.find((x) => Array.from(x.kanji).includes(ch) && x.kanji.includes(kanji));
      const idx = Array.from(w?.kanji ?? "").indexOf(ch);
      return (w?.radical?.parts ?? []).filter((p) => p.charIndex === idx).map((p) => p.glyph);
    };
    expect(partsAt("姉妹", "姉")).toEqual(["女", "市"]);
    expect(partsAt("姉妹", "妹")).toEqual(["女", "未"]);
    const single = wordPool.flatMap((w) => w.radical?.parts ?? []).filter((p) => p.glyph === "女");
    expect(single.length).toBeGreaterThan(0);
    for (const p of single) expect(p.position).toBe("left");
  });

  it("gives every character with a known radical its own part", () => {
    for (const w of wordPool) {
      const parts = w.radical?.parts ?? [];
      const indexes = new Set(parts.map((p) => p.charIndex));
      for (const i of indexes) expect(i).toBeLessThan(Array.from(w.kanji).length);
    }
    const twoChar = wordPool.find((w) => w.kanji === "電話");
    if (twoChar) expect(new Set(twoChar.radical?.parts?.map((p) => p.charIndex))).toEqual(new Set([0, 1]));
  });
});
