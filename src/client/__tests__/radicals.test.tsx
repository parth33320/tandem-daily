import { describe, it, expect } from "vitest";
import { analyzeWordRadicals, isKnownRadicalChar } from "@/shared/game/radicals";
import { toWord, fromRow, WORD_ROWS } from "../lib/words";
import { wordPool } from "@/shared/wordPool";

const glyphsAt = (kanji: string, idx: number) =>
  analyzeWordRadicals(kanji)
    .parts.filter((p) => p.charIndex === idx)
    .map((p) => p.glyph);

describe("analyzeWordRadicals", () => {
  it("splits hand-decomposed characters into both halves in pulse order", () => {
    expect(glyphsAt("姉妹", 0)).toEqual(["女", "市"]);
    expect(glyphsAt("姉妹", 1)).toEqual(["女", "未"]);
    expect(glyphsAt("兄", 0)).toEqual(["口", "儿"]);
    expect(analyzeWordRadicals("兄").parts.map((p) => p.position)).toEqual(["top", "bottom"]);
    expect(glyphsAt("明", 0)).toEqual(["日", "月"]);
  });

  it("never files 夫 under 女", () => {
    for (const word of ["夫婦", "丈夫", "大丈夫", "工夫"]) {
      const idx = Array.from(word).indexOf("夫");
      for (const g of glyphsAt(word, idx)) expect(g).not.toContain("女");
    }
  });

  it("shows the variant form next to the base radical", () => {
    // A wrapper radical now also emits its inner body as a second pulse.
    expect(glyphsAt("池", 0)).toEqual(["氵/水", "池"]);
    expect(glyphsAt("神", 0)).toEqual(["礻/示", "神"]);
    // A radical with no variant form keeps the base glyph alone (plus inner body).
    expect(glyphsAt("森", 0)).toEqual(["木", "森"]);
  });

  it("lights a character that is its own radical as a whole glyph", () => {
    const [car] = analyzeWordRadicals("車").parts;
    expect(car).toMatchObject({ glyph: "車", position: "whole" });
    const [bird] = analyzeWordRadicals("鳥").parts;
    expect(bird?.position).toBe("whole");
  });

  it("gives unknown characters a whole-glyph part instead of skipping them", () => {
    const info = analyzeWordRadicals("々々");
    expect(info.parts).toHaveLength(2);
    expect(info.parts[0]).toMatchObject({ charIndex: 0, glyph: "々", icon: "🈳", position: "whole" });
    expect(isKnownRadicalChar("老")).toBe(true);
    expect(isKnownRadicalChar("海")).toBe(true);
  });

  it("covers every character in multi-character words with its own index", () => {
    const info = analyzeWordRadicals("電話");
    expect(new Set(info.parts.map((p) => p.charIndex))).toEqual(new Set([0, 1]));
    expect(info.charIndex).toBe(0);
    expect(info.breakdown).toBe("雨 (rain / weather) + 電 (character body) + 言 (words / speech) + 舌 (tongue / speak)");
  });

  it("is deterministic and handles the empty string", () => {
    expect(analyzeWordRadicals("海")).toEqual(analyzeWordRadicals("海"));
    const empty = analyzeWordRadicals("");
    expect(empty.parts).toEqual([]);
    expect(empty.position).toBe("whole");
  });
});

describe("runtime radical fallback", () => {
  it("toWord analyzes words that ship without a radical", () => {
    const base = wordPool[0];
    if (!base) throw new Error("empty pool");
    const { radical: _ignored, ...withoutRadical } = base;
    const w = toWord({ ...withoutRadical, kanji: "姉妹" });
    expect(w.radical?.parts?.map((p) => p.glyph)).toEqual(["女", "市", "女", "未"]);
  });

  it("toWord keeps a stored radical untouched", () => {
    const base = wordPool[0];
    if (!base?.radical) throw new Error("fixture missing radical");
    expect(toWord(base).radical).toBe(base.radical);
  });

  it("fromRow (community words) always gets radicals", () => {
    const row = WORD_ROWS[0];
    if (!row) throw new Error("no rows");
    const w = fromRow({ ...row, form: "休日" });
    expect(w.radical?.parts?.map((p) => p.charIndex)).toEqual([0, 0, 1]);
  });
});
