# Tandem Daily: Implementation Tasks

Each task ends with `npm run verify` passing (steering §4). Requirement numbers refer to [`requirements.md`](requirements.md).

## 1. Platform and data
- [x] 1.1 Devvit Web app from the React starter: `game.html` (expanded) and `splash.html` (inline feed card).
- [x] 1.2 Hono server routes `/api/daily`, `/api/score`, `/api/share` with Redis streaks, stats and flair (Req 8).
- [x] 1.3 308-word bilingual deck with Japanese and Chinese meanings, readings, two hint sentences and a fun fact per word; `scripts/fix-clues.mjs` generates `src/shared/wordPool.ts`.
- [x] 1.4 Offline fallback: deal locally when `/api/daily` fails or exceeds 8 s (Req 2.5).

## 2. Dealing and grading
- [x] 2.1 Option sets per language with traps for False/Half Friends (Req 2.3–2.4).
- [x] 2.2 Fresh 32-bit `crypto` seed on every start; xorshift32 dealing; no False Friend first (Req 2.1–2.2).
- [x] 2.3 Fix: a queued start (before `/api/daily` resolves) also deals a fresh hand.
- [x] 2.4 Fix: remove the effect that refetched `/api/daily` on direction change and overwrote the fresh hand.
- [x] 2.5 Grade, 50/50 and Hint against the effective direction's option set (Req 3.4, 4.2, 4.4).
- [x] 2.6 `resolveEffectiveDirection` for "I speak neither", with an `fmix32` finaliser after a test showed the parity-only version gave just two patterns (Req 3.2).

## 3. Screens
- [x] 3.1 Start screen: three relabelled radios, single Start button, ☰ Menu → How to Play dialog (Req 1).
- [x] 3.2 Exam-style `CardView` with HUD: timer, on/off switch, `+N pts`, `Score: N/500` (Req 3.5–3.6).
- [x] 3.3 Vertical `ChoiceButtons` panel that fits 375×667 (Req 3.3).
- [x] 3.4 Lifelines: 50/50, Observe Writing (renamed from X-Ray), Hint; Poll removed (Req 4).
- [x] 3.5 `RevealView`: centred relation/result pills, word shown once, readings/meanings, radicals + fun fact; the chosen answer is not echoed (Req 6).
- [x] 3.6 `EndScreen`: Similarity meter with breakdown and tooltip, share states, Play Again, Main Menu (Req 7).
- [x] 3.7 "I speak neither": free radical pulses/emoji, meanings unlocked by Observe Writing (Req 5).

## 4. Radicals
- [x] 4.1 Radical analyzer and full-deck coverage. See [`../radical-analyzer/tasks.md`](../radical-analyzer/tasks.md).

## 5. Tests
- [x] 5.1 Vitest suites: logic, hook behaviour, components, screens, server API.
- [x] 5.2 Property-based tests with fast-check (`src/client/__tests__/properties.test.tsx`).
- [x] 5.3 Playwright: every mode to the end screen, lifelines, reveal/end, menu, viewport fit on mobile + desktop; fail fast on `pageerror`.

## 6. Kiro setup
- [x] 6.1 Steering: `.kiro/steering/guardrails.md`, kept in sync with the code; `AGENTS.md` for Devvit rules.
- [x] 6.2 Hooks: `anti-rewrite`, `file-size-guard` (`scripts/check-file-size.mjs`), `pre-push-verify`.
- [x] 6.3 Specs: this spec and `radical-analyzer`.

## 7. Submission
- [x] 7.1 BSD-3-Clause `LICENSE` (keeps the Devvit template's notice); README rewritten.
- [x] 7.2 `npm run verify` passes on the final tree.
- [x] 7.3 `npx devvit upload`, install on r/TandemDailyGame, link the post in the README.
- [x] 7.3a Fix from the live test: the shared comment read "180/5", and logged-out visitors could make the app account comment. `/api/share` moved to `routes/share.ts`: login required, validated input, server-side puzzle number and streak; client waits for score submission; end-screen retry works (Req 8.3–8.5).
- [ ] 7.4 Record the demo video (< 3 min) and link it.

## Later (not in this submission)
- [ ] Live multiplayer rooms: code and tests exist (`routes/rooms.ts`, `core/roomStore.ts`, `RoomScreen`), parked per steering §9 until play-tested on Reddit.
