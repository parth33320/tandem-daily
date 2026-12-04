# Radical Analyzer: Requirements

## Introduction

Characters are built from components (radicals). Showing those components, e.g. 姉 = 女 woman + 市 market, teaches people to read the shapes, and is the core of the 🔬 Observe Writing lifeline and the "I speak neither" mode. This spec covers `src/shared/game/radicals.ts`, one deterministic module used by the build script (`scripts/fix-clues.mjs`), the client and the server.

## Glossary

- **Part**: one component of one character: `charIndex`, `glyph`, `icon` (emoji), `name`, `meaning`, optional `jaMeaning`/`zhMeaning`, and `position` (the region of the character it occupies).
- **Position**: `left | right | top | bottom | whole` or an enclosure shape (`wrap-bl`, `wrap-tl`, `inner-tr`, `inner-br`, `surround`, `box`, `center`). Each maps to a CSS `clip-path` mask in `KanjiRadicalDisplay`.

---

## Requirement 1: Coverage

**User story:** As a learner, I want every character of every word to light up, so no part of the word is skipped.

1. FOR every character in a word, `analyzeWordRadicals` SHALL return at least one part with that character's index.
2. FOR the 308-word deck, every part SHALL be a real component: no placeholder meanings (`ideograph`, `character body`, `mark / handle`).
3. IF a character is not in the tables (e.g. a future community word), THE SYSTEM SHALL still return one whole-character part, so the UI never breaks.

## Requirement 2: Accuracy

**User story:** As a learner, I want the breakdowns to be correct, so I don't learn wrong components.

1. Characters with two meaningful halves SHALL be split into both, in reading order (e.g. 兄 = 口 top + 儿 bottom; 明 = 日 left + 月 right; 姉 = 女 + 市; 妹 = 女 + 未).
2. A character that *is* its radical (車, 鳥, 子, 父) SHALL light up whole, not half.
3. Variant forms SHALL be shown with their base (氵/水, 礻/示).
4. Known-wrong pairings SHALL never appear (e.g. 夫 is never filed under 女).
5. WHERE a component's sense differs between the languages, the part SHALL carry `jaMeaning` and `zhMeaning`, and the UI SHALL show the one for the card's direction.

## Requirement 3: Determinism and independence

1. `analyzeWordRadicals(word)` SHALL be a pure function: the same input always gives the same output.
2. Each character SHALL be analysed independently: the parts for `a + b` SHALL equal the parts for `a` followed by the parts for `b` (shifted by `a`'s length).
3. Parts SHALL be ordered by `charIndex`, so the pulse walks the word left to right.

## Requirement 4: One source of truth

1. The build script, the client (`lib/words.ts`) and the server (`routes/api.ts`) SHALL all use `analyzeWordRadicals`; no second radical table may exist.
2. The stored `wordPool.ts` SHALL equal what the analyzer produces, so it cannot drift.
3. Words without a stored radical (e.g. community rows via `fromRow`) SHALL be analysed at runtime.
4. The generator SHALL stop with an error if any word fails Requirement 1.
