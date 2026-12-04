# Tandem Daily

**A daily Chinese × Japanese "false friends" card game that lives inside a Reddit post.**

Chinese and Japanese share thousands of written characters, but a shared word does not always share a meaning. 手紙 is a *letter* in Japanese and *toilet paper* in Chinese. Tandem Daily turns that trap into a five-card daily game: you see the word, pick its meaning in the other language, and learn whether it is a **True Friend** (same meaning), a **Half Friend** (related but shifted), or a **False Friend** (a trap).

Built with [Kiro](https://kiro.dev) for **Kiroween 2026, Frankenstein category**.

> **Play it:** <https://www.reddit.com/r/TandemDailyGame/comments/1ycwe19/tandemdaily/> (no login needed to play; log in to save your streak and share)
> **Demo video:** `<add your YouTube URL here>`
>
> On a phone, Reddit's *mobile website* may show "This community has not been reviewed" because the subreddit is new. That screen is Reddit's; the desktop site or the Reddit app opens the game directly.

---

## Who it is for

- Learners of Japanese who already read Chinese, and the reverse. Their biggest mistakes come from words they *think* they know.
- Players who know neither language. The **I speak neither** mode teaches the building blocks of characters (radicals) as pictures first.
- Reddit communities who want a shared daily puzzle with streaks, flair and results posted to the comments.

## Game modes

| Mode | You see | You answer in |
|---|---|---|
| **Chinese to Japanese** | the word | its Japanese meaning |
| **Japanese to Chinese** | the word | its Chinese meaning |
| **I speak neither** | the word, with free radical emojis and red pulses on each part of the character | each card is randomly Chinese→Japanese or Japanese→Chinese |

Each game deals five fresh random words from a 308-word bilingual deck. The first card is never a False Friend.

## Features

**Core game**
- 100 points per card (500 max), with a 15-second timer that can be switched off at any time.
- A top bar showing the card's remaining worth (`+N pts`) and the running score (`Score: N/500`).
- A reveal card with the word, both readings and meanings, its radicals, and a fun fact.
- An end screen with a Similarity meter (how many of the five words were True Friends), streak, share-to-comments, Play Again, and Change Mode.
- ☰ Menu → **How to Play** on the start screen.

**Lifelines** (each deducts from the current card)
- ✂️ **50/50** (−20): removes two wrong answers.
- 🔬 **Observe Writing** (−20): pulses each component of the character in turn and names what it means. Two-part characters alternate, e.g. 姉 = 女 woman + 市 market. Where a component's sense differs by language, it shows the meaning for the language you're answering in.
- 💡 **Hint** (−15): a fill-in-the-blank sentence in the target language.

**Radical analysis**
- `src/shared/game/radicals.ts` is a deterministic Kangxi radical and component lookup, used by the build script, the client and the server.
- Every character in all 308 words has a real component breakdown. The generator refuses to build the deck if any character is missing one, and the tests audit the whole deck on every run.
- Component highlights use CSS `clip-path` masks for left/right, top/bottom and enclosure shapes.

**Reddit integration**
- Daily streaks and scores in Redis; user flair for streaks and perfect days.
- **Share Score to Comments** posts your result as you (e.g. `Tandem Daily #703 · 180/500 🟩🟩🟩🟥🟩 · 🔥 2-day streak`). Sharing needs a Reddit login. The server builds the comment itself from your validated score and its own puzzle number and streak, so the app account can't be made to post arbitrary text.
- Inline feed splash (`splash.html`) and a full-screen game (`game.html`).

## The Frankenstein stack

Tandem Daily stitches together pieces that don't usually meet:

- A **Reddit post** as the game runtime: Devvit Web, with React 19 in a cross-origin iframe and a Hono serverless backend with Redis.
- A **Kangxi radical decomposition engine** that runs in a Node build script (TypeScript loaded directly through Node's type stripping) and at runtime on both client and server.
- A **bilingual Chinese–Japanese lexicon** where one word carries two meaning sets, graded by direction.
- **Procedural Web Audio** sound effects, generated in code with no audio files.

## Try it locally

Requirements: Node.js 22+ (see `.nvmrc`), and a Reddit account for Devvit.

```bash
npm install
npm run dev:local    # standalone build at http://127.0.0.1:5173/game.html (no Reddit needed)
npm run login        # authenticate the Devvit CLI
npm run dev          # verify, then playtest on your dev subreddit
```

Without a Devvit server, `dev:local` deals an offline hand, so the full game runs locally.

## Testing

```bash
npm run verify       # lint + type-check + unit tests + Playwright E2E + build
npm test             # Vitest unit, integration and property-based tests
npm run test:e2e     # Playwright on a 375×667 phone and a 1280×800 desktop
```

- **Unit / integration (Vitest):** game logic, direction-aware grading, lifelines, the countdown, components, the server API, and the radical analyzer with a 308-word integrity audit.
- **Property-based (fast-check):** generated inputs check that:
  - every dealt hand has five distinct words with the correct answer among four unique options in both languages;
  - every character of any word gets a radical part;
  - "I speak neither" always resolves to a real direction.
- **End-to-end (Playwright):** every mode played to the end screen, each lifeline, the reveal and end screens, the How to Play menu, and viewport fit on both screen sizes.

## Project layout

```
.kiro/                      Kiro specs, steering and hooks (see docs/KIRO.md)
scripts/fix-clues.mjs       regenerates src/shared/wordPool.ts (sentences + radicals, with a validation gate)
scripts/check-file-size.mjs used by the file-size-guard hook
src/
├── client/                 React front end (runs in the Reddit iframe)
│   ├── components/         StartScreen, GameScreen, CardView, ChoiceButtons, RevealView,
│   │                       EndScreen, KanjiRadicalDisplay, LifelineBar, …
│   ├── hooks/              useDailyGame (game state machine), useSound
│   ├── lib/                daily.ts (dealing), content.ts (option sets), words.ts, hints.ts
│   └── __tests__/          Vitest suites, including properties.test.tsx
├── server/routes/api.ts    /api/daily, /api/score (Hono on Devvit)
├── server/routes/share.ts  /api/share (login required, server-built comment)
└── shared/                 code shared by client, server and scripts
    ├── wordPool.ts         308 words with clues and radicals (generated)
    └── game/radicals.ts    Kangxi radical + component analyzer
tests/e2e/                  Playwright suites
```

The repo also contains a live multiplayer rooms feature (`src/server/routes/rooms.ts`, `src/server/core/roomStore.ts`, `RoomScreen`). It is tested but not switched on in this version.

## How Kiro was used

Specs, steering and hooks live in [`.kiro/`](.kiro). The full write-up is in [`docs/KIRO.md`](docs/KIRO.md).

**Kiro Crew companion app:** [tandem-daily-crew](https://github.com/parth33320/tandem-daily-crew) adds a QA agent to Kiro Crew. It runs this repo's verification suite nightly and explains failures. It also explains any word's radicals with this repo's analyzer, and drafts the daily r/TandemDailyGame post.

## Attribution

- **Starter template:** generated from Reddit's official Devvit Web React starter template (`@devvit/web`, React, Hono, Tailwind CSS), which is BSD-3-Clause licensed; Reddit's notice is kept in [`LICENSE`](LICENSE) as that license requires. The game, word deck, radical engine, UI and tests were written for this project.
- **Libraries:** React, Hono, Tailwind CSS, Framer Motion, Vitest, Testing Library, fast-check and Playwright, under their own licenses.
- **Word data:** the 308 words, their Japanese and Chinese readings and meanings, the hint sentences and the fun facts were compiled by hand for this project, with meanings checked against public web search results (Google). No dictionary database or dataset was imported or copied.
- **Radical data:** the radical and component breakdowns in `src/shared/game/radicals.ts` were written by hand for this project.

## License

[BSD 3-Clause](LICENSE).
