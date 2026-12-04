# Tandem Daily: Design

## Architecture

```
┌──────────────────────── Reddit post (Devvit Web) ─────────────────────────┐
│                                                                            │
│  Client: React 19 + Tailwind 4 (iframe)      Server: Hono on Devvit        │
│  ┌───────────────────────────────┐           ┌──────────────────────────┐  │
│  │ splash.html  → inline feed card│  fetch   │ routes/api.ts            │  │
│  │ game.html    → GameScreen      │ ───────▶ │  GET  /api/daily          │  │
│  │   useDailyGame (state machine) │          │  POST /api/score          │  │
│  │   lib/daily.ts  (dealing)      │          │  POST /api/share          │  │
│  │   lib/content.ts (option sets) │          │ Devvit Redis + Reddit API │  │
│  └───────────────┬───────────────┘           └────────────┬─────────────┘  │
│                  └──────────── src/shared ─────────────────┘                │
│        api.ts (contracts) · wordPool.ts (308 words, generated)              │
│        game/content.ts (types) · game/radicals.ts (radical analyzer)        │
└────────────────────────────────────────────────────────────────────────────┘
```

## Screens and components

```
GameScreen                          renders from game.phase (no timers)
├── StartScreen                     direction radios, Start, ☰ Menu → How to Play dialog
├── CardView                        (phase "playing", not revealed)
│   ├── HUD: timer · on/off switch · card-worth pill · score pill
│   ├── TargetLanguagePrompt        "Guess the JAPANESE/CHINESE meaning"
│   ├── KanjiRadicalDisplay         word + red clip-path pulses + radical pills
│   ├── CluesDisplay                Hint sentence
│   └── LifelineBar                 50/50 · Observe Writing · Hint
├── ChoiceButtons                   vertical panel of 4 answers
├── RevealView                      relation + result, word, readings/meanings, radicals, fun fact
└── EndScreen                       title, Similarity meter + tooltip, scorecard, share, Play Again, Main Menu
```

## State: `useDailyGame(direction)`

- `phase`: `"start" | "playing" | "ended"`, plus `revealed` per card.
- `daily`: the dealt `DailyResponse` (cards replaced by a fresh deal on every start).
- `currentCard`, `score`, `answers[]`, `eliminatedIndices`, `showClues`, `showRadicalOverlay`.
- `lifelinesUsed`: `{ fiftyFifty, xray, twentyQuestions }` (reset per card).
- `timer` (15 → 0), `timerEnabled`, `timerPaused` (2 s pause after a lifeline).
- `_practiceSeed`: the game's seed. `effectiveDirection` is derived from it (below).

### Seeds and dealing
- `createRandomSeed()`: `crypto.getRandomValues` → uint32 (never 0), with a `Math.random ^ Date.now` fallback.
- `dealDailyCards(puzzle, dir, pool, seed)`: an xorshift32 stream (seed 0 is mapped to 1) picks five distinct words, the first never a False Friend. `dealWord` builds the Japanese and Chinese option sets (`optionSet`), putting the other language's meaning in as a trap for False/Half Friends.
- Without a seed, the deal is deterministic per puzzle number: the shared daily hand.

### Effective direction
`resolveEffectiveDirection(dir, seed, cardIdx)` returns `dir` for `zh2ja`/`ja2zh`. For `en` it mixes the seed and card index and applies the murmur3 `fmix32` finaliser before reading one bit. Without the finaliser the bit is just seed/card parity, so a whole game could only alternate. Every consumer (prompt, `ChoiceButtons`, grading, 50/50, Hint, `RevealView`) reads the same value.

### Scoring
`100 − Σ(costs of lifelines used on the card)`, floored at 0, only for a correct answer. Costs: 50/50 20, Observe Writing 20, Hint 15. `CardView` derives its `+N pts` pill from the same costs.

## Server (`src/server/routes/api.ts`)

| Route | Behaviour | Redis keys |
|---|---|---|
| `GET /api/daily` | daily puzzle number (days since 2025-01-01), deterministic cards, streak, played flag, per-card stats | `streak:{user}`, `played:{user}:{puzzle}`, `stats:{puzzle}:{card}` (hash) |
| `POST /api/score` | rejects repeat submissions; extends or resets the streak; `hIncrBy` per answer; sets flair | same |
| `POST /api/share` (`routes/share.ts`) | login required; validates score (0–500) and 🟩/🟥 row; builds the text from the server's puzzle number and `streak:{user}`; comments as the user, else as the app with `u/<name>:` | reads `streak:{user}` |

## Visual design

Casino-felt background with parchment cards (`.paper-card`), gold accents (`.gold-text`, `--primary`) and translucent panels (`.glass`); five `data-theme` palettes in `index.css` (felt, library, neon, ink, lacquer). Radical pulses use per-position CSS `clip-path` masks (left/right/top/bottom/whole plus enclosure shapes such as `wrap-bl`, `surround`, `box`).

## Sound

Procedural Web Audio (`utils/soundEffects.ts`), with no audio files: tick on lifelines, chime on correct, thud on wrong.

## Testing strategy

- **Vitest:** game logic, direction-aware grading, the countdown, components, the server API, and the radical analyzer with a 308-word audit.
- **Property-based (fast-check):**
  - every dealt hand has 5 distinct words with the answer among 4 unique options in both languages;
  - every character gets a radical part;
  - `en` always resolves to a real direction.
- **Playwright:** each mode played to the end screen; every lifeline; reveal and end screens; the How to Play menu; viewport fit on a 375×667 phone and a 1280×800 desktop. Every test fails fast on `pageerror`.
- **Gate:** `npm run verify` = lint → `tsc --build` → Vitest → Playwright → Vite build.
