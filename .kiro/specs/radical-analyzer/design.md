# Radical Analyzer: Design

## Data

```
KANGXI_DEFS: RadicalDef[]       radical → { glyph, alt?, icon, name, meaning, jaMeaning?, zhMeaning?, pos, chars }
MULTI_PART_CHARS: Record<char, PartTemplate[]>   hand-authored splits, in pulse order
CHAR_INDEX: Map<char, RadicalDef>                built once from KANGXI_DEFS; first match wins
```

## Algorithm: `analyzeWordRadicals(word)`

```
for each character ch at index i (Array.from, so astral characters are safe):
  if MULTI_PART_CHARS[ch]      → push each template with charIndex i
  else if CHAR_INDEX has ch    → push one part:
        glyph    = "alt/base" when the character uses the variant form, else base
        position = "whole" if ch is the radical itself, else def.pos
  else                          → push a whole-character fallback part
return { ...first part (charIndex, glyph, icon, name, position), breakdown, parts }
```

The function only reads static tables, so it is pure, and each character's parts depend on that character alone (Req 3).

## Where it runs

| Caller | Use |
|---|---|
| `scripts/fix-clues.mjs` | Imports the `.ts` module directly (Node's type stripping) to regenerate `wordPool.ts`; **validation gate** throws on missing parts or placeholder meanings |
| `src/client/lib/words.ts` | `toWord`: `p.radical ?? analyzeWordRadicals(p.kanji)`; `fromRow` always analyses |
| `src/server/routes/api.ts` | `toServerWord`, same fallback |
| `KanjiRadicalDisplay` | Cycles `parts` every 950 ms; the active part's `position` selects a `clip-path` mask over the character; pills show emoji + glyph, plus the direction's meaning once Observe Writing is used |
| `RevealView` | Lists every part; shows "JP: … · CN: …" when the two meanings differ |

## Verification

- **Example tests** (`radicals.test.tsx`): the multi-part splits, 夫 never under 女, variant glyphs, self-radicals lit whole, the unknown-character fallback, runtime fallbacks.
- **Deck audit** (`useDailyGame.behavior.test.tsx`): all 308 words have valid indices and positions, a part for every character, no forbidden pairs, and `wordPool.ts` equals the analyzer's output.
- **Property tests** (`properties.test.tsx`, fast-check), over random words built from deck characters and arbitrary CJK ideographs:
  - every character covered and every part well-formed;
  - deterministic, and concatenation-independent;
  - parts ordered by character;
  - zero placeholder parts in the deck.
