# Kiro Steering Guardrails for Tandem Daily

Permanent, non-negotiable development rules for Tandem Daily. Every contributor and AI agent follows them. When the code and this file disagree, fix one of them in the same change; never leave them out of sync.

---

## 1. Surgical Edits Only

- **Modify only the specific functions, hooks, or JSX blocks required for a task.**
- **Never rewrite working files from scratch or delete existing features** unless the task explicitly asks for it.
- Prefer minimal, targeted changes over broad refactoring.
- If a change touches several unrelated areas, split it into separate tasks.

---

## 2. Devvit & Mobile Viewport Invariants

These rules are **absolute**.

### 2.1 Cursor Behavior
- **Never use `cursor: none` or custom cursor overlays.** Hiding the cursor breaks Devvit's cross-origin iframe and native pointer visibility.
- Use standard browser cursors (`cursor: default`, `cursor: pointer`, `cursor: not-allowed`).

### 2.2 Render From State, Never From Timers
- `GameScreen` chooses what to show **directly from `game.phase`** (`"start"` → `StartScreen`, `"playing"` → `CardView` + `ChoiceButtons` or `RevealView`, `"ended"` → `EndScreen`).
- **Never gate visibility behind `setTimeout` or async state updates.** Timers are throttled in Devvit iframes and Playwright.
- Let Framer Motion's `initial` / `animate` props handle entrance transitions.

### 2.3 Mobile Viewport Fit
- **The playing screen must fit a `375×667` phone.** The question card, lifelines, and all 4 answer buttons (`answer-option-0..3`) must be visible without scrolling.
- `GameScreen`'s root is `h-[100dvh] overflow-y-auto flex flex-col`; the playing area is a `flex-1 min-h-0 flex flex-col` column.
- **Answers are a vertical panel** (`ChoiceButtons`: `flex flex-col gap-1.5`, full width up to `max-w-md`), one full-width button per option, so long meanings wrap instead of overflowing.
- No rigid aspect ratios on the card; let content decide its height.
- No horizontal overflow at 375px (`document.documentElement.scrollWidth <= window.innerWidth`).

---

## 3. Stable `data-testid` Contracts

- **Never remove or rename an existing `data-testid`** during restyling or refactoring. If a feature is removed on purpose, remove its IDs from this table in the same change.
- **Never remove or alter the direction `<input type="radio" name="direction">` elements.**

### Required `data-testid` Attributes

| Component | Selector | Description |
|-----------|----------|-------------|
| `StartScreen` | `direction-zh2ja` | "Chinese to Japanese" radio label |
| `StartScreen` | `direction-ja2zh` | "Japanese to Chinese" radio label |
| `StartScreen` | `direction-en` | "I speak neither" radio label |
| `StartScreen` | `start-button` | Start Game / Play Again |
| `StartScreen` | `menu-button` | ☰ Menu toggle |
| `StartScreen` | `menu-how-to-play` | Menu item that opens How to Play |
| `StartScreen` | `how-to-play` | How to Play dialog |
| `StartScreen` | `close-how-to-play` | Dialog close (✕) |
| `CardView` | `question-card` | Active question container |
| `CardView` | `card-worth-pill` | Remaining points for this card (`+N pts`) |
| `CardView` | `cumulative-score-pill` | Running total (`Score: N/500`) |
| `KanjiRadicalDisplay` | `xray-radical-hint` | Radical component pills |
| `LifelineBar` | `lifeline-5050` | ✂ 50/50 |
| `LifelineBar` | `lifeline-xray` | 🔬 Observe Writing |
| `LifelineBar` | `lifeline-20q` | 💡 Hint |
| `ChoiceButtons` | `choices-panel` | Vertical answer panel |
| `ChoiceButtons` | `answer-option-0` … `answer-option-3` | Answers A–D |
| `RevealView` | `reveal-card` | Reveal container |
| `RevealView` | `reveal-status` | Relation + Correct/Wrong pills |
| `RevealView` | `reveal-word` | The word, shown once |
| `RevealView` | `reveal-radicals` | Radicals section |
| `RevealView` | `reveal-fun-fact` | Fun fact section |
| `RevealView` | `next-card-button` | Next Card / See Final Score |
| `EndScreen` | `play-again-button` | Play Again |
| `EndScreen` | `main-menu-button` | Change Mode / Main Menu |

---

## 4. Single-Task Verification

- **After every task, run `npm run verify`** (`lint`, `test:types`, `test`, `test:e2e`, `build`).
- A task is not complete until the whole suite passes with 0 errors. Fix failures before starting the next task.
- New behaviour ships with a test that asserts that behaviour. A green run of the old suite is not proof.

---

## 5. Fail-Fast E2E Testing

- Every Playwright test attaches a page error handler first:
  ```ts
  page.on('pageerror', (err) => { throw err; });
  ```
  so any uncaught runtime error fails the test immediately with its stack trace.
- Use the stable `data-testid` selectors above, not CSS classes or layout-dependent text.
- Interactive elements are asserted with `toBeVisible()` **and** `toBeInViewport()` on both projects: `mobile` (375×667) and `desktop` (1280×800).

---

## 6. Forbidden Patterns

| Pattern | Alternative |
|---------|-------------|
| `cursor: none` / custom cursors | Default browser cursors |
| `setTimeout` gating visibility | Render from `game.phase` |
| `min-h-screen` + `items-center` on the playing screen | `h-[100dvh] overflow-y-auto flex flex-col` |
| Horizontal row of fixed-width answer buttons | Vertical `ChoiceButtons` panel |
| Removing a `data-testid` silently | Update §3 in the same change |
| Removing the direction radio inputs | Keep them; they carry accessibility |
| TypeScript `as` casts | Type guards (see `AGENTS.md`) |
| Brittle CSS/text selectors in E2E | `data-testid` selectors |

---

## 7. Recover via Git, Never Patch Over Corruption

- If an edit causes syntax or redeclaration errors, **run `git checkout HEAD -- <file>`** to restore a clean baseline, then reapply a small targeted diff.
- Never "fix" a corrupted file by writing more code on top of it.

---

## 8. Small Modules & Sub-Routers

- **Never add more than 100 lines to an existing file in one edit.**
- **Source files stay at or under 250 lines.** Files already above the limit (`useDailyGame.ts`, `routes/api.ts`) may be edited but must not grow. Tests, the generated `wordPool.ts` and the `radicals.ts` data table are exempt. Enforced by `.kiro/hooks/file-size-guard.kiro.hook` → `scripts/check-file-size.mjs`.
- New backend endpoints go in their own Hono sub-router file, mounted on `api` in one line.
- `src/shared/wordPool.ts` is generated: change `scripts/fix-clues.mjs` or `src/shared/game/radicals.ts`, then run `node scripts/fix-clues.mjs`. Never hand-edit the pool.

---

## 9. Parked Features

- Live multiplayer rooms (`src/server/routes/rooms.ts`, `src/server/core/roomStore.ts`, `src/shared/room.ts`, `useRoomGame`, `RoomScreen`, `RoomChat`) are **not mounted or shown**. Their tests keep passing. Do not wire them into `GameScreen` or `api.ts` until they have been play-tested on Reddit.

---

## Enforcement

1. **Kiro hooks**: `anti-rewrite` (blocks one edit deleting >120 lines in `src/`), `file-size-guard` (§8), and `pre-push-verify` (runs `npm run verify`).
2. **`npm run verify`** before every push.
3. **Playwright** on mobile (375×667) and desktop (1280×800).
4. **Code review** against this file.
