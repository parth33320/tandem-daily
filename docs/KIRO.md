# How Kiro was used to build Tandem Daily

I built Tandem Daily in **Kiro IDE** between November 21 and December 4, 2026. The short version: I started by prompting, hit the usual problems, and then turned the lessons into **steering**, **hooks**, **specs** and a **verify-after-every-task** rule. From then on, the agent's changes stayed small, tested and in line with the project. Everything referenced below is in [`.kiro/`](../.kiro), [`AGENTS.md`](../AGENTS.md), [`scripts/`](../scripts) and the test suites.

---

## 1. From vibe coding to a contract

The first day (Nov 21) was plain prompting. In the commit history it shows: "Fix blank green screen crash + add ErrorBoundary", "Fix test file TypeScript errors", "Fix all 4 bugs". Each fix was quick, but each prompt could quietly undo something else, and I had nothing that told me when it did.

So on Nov 22 I added the pieces everything else rests on:
- stable `data-testid` attributes on every interactive element;
- Playwright tests on a phone (375×667) and a desktop (1280×800);
- an offline fallback so the game runs without Reddit;
- a single `npm run verify` gate: lint, type-check, unit tests, E2E, build.

On Nov 23 (and again on Dec 3, as the app grew) I wrote the rules down as steering, added the spec and added hooks. That's the point where Kiro stopped being "fast autocomplete for features" and became a collaborator I could hand larger tasks to.

## 2. Steering: the rules the agent never forgets

- **[`.kiro/steering/guardrails.md`](../.kiro/steering/guardrails.md)** holds the project's non-negotiable rules:
  - surgical edits only;
  - Devvit iframe constraints (no custom cursors; render from state, never from `setTimeout`);
  - the mobile fit rule: all four answers visible at 375×667;
  - a table of `data-testid` contracts that may never be silently removed;
  - "run `npm run verify` after every task";
  - fail-fast Playwright (`pageerror` throws);
  - forbidden patterns;
  - recovery via `git checkout` instead of patching broken files;
  - small modules: 100 lines per edit, 250 lines per file.
- **[`AGENTS.md`](../AGENTS.md)** holds Devvit Web platform rules: `navigateTo` instead of `window.location`, no type casts, named exports, register menu endpoints in `devvit.json`.

**The rule that made the biggest difference** was the `data-testid` contract combined with "verify after every task". I redesigned the UI many times: exam-style card, reveal layout, end screen, menu. I often pasted whole replacement components. Once, a pasted `RevealView` would have dropped three test IDs. Because of the guardrail, Kiro applied my visual changes surgically and kept the IDs, and the E2E suite stayed green. Without that rule, every redesign would have meant rewriting tests too.

**Other places steering visibly shaped the code:**
- **"No type casts"** made Kiro write runtime type guards instead of `as`. Untrusted JSON is now validated before use.
- **The viewport rule** is why every Playwright test asserts `toBeInViewport()` for the answers on both screen sizes, and why the answers became a vertical panel that wraps long meanings instead of a cramped row.
- **"Render from state"** removed a class of bugs where content only appeared after a timer fired. Timers are throttled inside Reddit's iframe and in Playwright.

I keep the steering doc in sync with the code. Its first rule now says that when the two disagree, one of them gets fixed in the same change.

## 3. Agent hooks: guardrails that run themselves

| Hook | Trigger | What it does |
|---|---|---|
| [`anti-rewrite`](../.kiro/hooks/anti-rewrite.kiro.hook) | a `src/**/*.ts(x)` file is edited | Fails if one edit deletes more than 120 lines and prints the `git checkout HEAD -- <file>` recovery command. Catches an agent "rewriting" a working file. The generated `wordPool.ts` is exempt. |
| [`file-size-guard`](../.kiro/hooks/file-size-guard.kiro.hook) | a `src/**/*.ts(x)` file is edited | Runs [`scripts/check-file-size.mjs`](../scripts/check-file-size.mjs). Source files must stay at or under 250 lines; files already over the limit may be edited but not grow; tests and generated data are exempt. |
| [`pre-push-verify`](../.kiro/hooks/pre-push-verify.kiro.hook) | manual | Runs the full `npm run verify`. |

These hooks changed how the agent structured new work. Instead of growing big files, new features land as new modules, which is how the radical engine ended up as its own shared file. I also had to tune the hooks against my own work. The first file-size guard flagged test files and crashed on deleted files, so it moved into a small script with explicit rules. A hook that cries wolf gets ignored, so a precise one matters.

## 4. Spec-driven development

There are two specs in [`.kiro/specs/`](../.kiro/specs), each with requirements (user stories with EARS-style "WHEN … THE SYSTEM SHALL …" acceptance criteria), a design, and a task list:

- **[`tandem-frankenstein`](../.kiro/specs/tandem-frankenstein/)**: the game: start screen, dealing, grading by direction, lifelines, "I speak neither", reveal, end screen, and the Reddit server routes.
- **[`radical-analyzer`](../.kiro/specs/radical-analyzer/)**: the radical engine: coverage, accuracy, determinism, and "one source of truth" for the build script, client and server.

**Compared with vibe coding:** the spec gave every change a target to check against. One example is the requirement "grade, 50/50 and Hint against the card's *effective* direction". Without it, the "I speak neither" mode would have shown a Chinese prompt while grading against the Japanese answer, which is exactly the class of bug the early days were full of. Each task in `tasks.md` maps to requirement numbers, and the tests assert those requirements directly.

**Where I went off-spec:** I prototyped live multiplayer rooms (Redis transactions, realtime channels, spectator mode, isolated chat). It's built and tested, but I parked it for this submission because I didn't have time to play-test it on Reddit. The steering doc records it as parked so the agent won't wire it back in by accident.

## 5. Verification-first: Kiro checks its own work

Every task ended with `npm run verify`. The suite grew to 210 Vitest tests and 27 Playwright scenarios, each run on a phone and a desktop. This loop caught real defects that a "looks right" review would have missed:

- **A broken randomizer.** The formula first used to pick each card's direction in "I speak neither" could only produce two patterns for a whole game: alternating, or its mirror. A test asserting "many different patterns" failed. Kiro traced it to the bit being plain parity and fixed it with a murmur3 mixing step.
- **Words repeating between games.** Choosing a non-default direction refetched the server's daily hand and overwrote the freshly dealt cards. A test now proves that switching direction makes one request and keeps the new hand.
- **A stuck RNG.** xorshift32 stays at zero forever when seeded with 0. The dealer now maps seed 0 to 1, and a test covers it.
- **A live-test bug: "180/5" and comments from a logged-out visitor.** Playing the deployed post in an incognito window, I shared a result and got a comment reading "180/5", posted by the app's own account. Kiro traced both:
  - the client sent the card count (5) as the maximum score;
  - when the server couldn't post as the logged-out visitor, it silently posted as the app, pasting in whatever the browser sent.

  That second part meant anyone could make the app account comment arbitrary text. Kiro moved `/api/share` into its own sub-router with a login check, input validation and a server-built comment, and added tests for each injection case.
- **Radical coverage.** Measuring coverage showed 178 characters without a real radical. We expanded the table to 37, then to 0. The generator now refuses to build the deck if any character falls back to a placeholder.

## 6. Property-based testing (fast-check)

Example tests check the cases you think of. Property tests check rules against hundreds of generated inputs:

- **Every hand is playable** ([`properties.test.tsx`](../src/client/__tests__/properties.test.tsx)). For any puzzle number, direction and 32-bit seed, the deal has 5 distinct words, a safe first card, and in *both* languages four unique options with the correct meaning at `correct` and a valid 50/50 pair.
- **Every character gets a radical part.** For random words built from deck characters *and* arbitrary CJK ideographs the table has never seen, every character is covered and every part is well-formed. The analysis is also deterministic and independent of neighbouring characters, so `parts(a + b) = parts(a) ++ parts(b)`.
- **"I speak neither" always resolves to a real language**, deterministically.
- **The room flow is fair** ([`rooms.pbt.spec.ts`](../src/server/routes/rooms.pbt.spec.ts)). Random sequences of joins, deals, answers (including invalid and duplicate ones), advances and chats from four users run against the real route handlers. Points only arrive as one card's worth at the reveal, never twice for the same card; spectators never hold an answer; only the host can advance.

PBT caught something unit tests didn't: my own test was too weak. The first version of the room property passed even when I deliberately broke the server to let spectators answer. Purely random commands almost never reached a reveal. The fix was to bias the generator toward realistic play and add coverage counters (reveals, awards, spectator attempts), so the test fails if it never exercises the interesting states. With that, it catches the deliberately broken server.

## 7. Kiro as a reviewer

For the multiplayer prototype, I asked Kiro to implement a design I'd drafted. It reviewed the design first and changed it before writing code:
- **Impersonation:** identity moved from a client-sent id to the server's Reddit user, because every player id was broadcast and anyone could act as host.
- **Lost answers:** a plain read-modify-write in Redis would drop simultaneous answers, so it uses `watch`/`multi`/`exec` with retries. The test harness proves the retry happens.
- **A missing permission:** reading the Devvit config schema, it found realtime is off by default.

Even parked, that review shaped how I think about building on a serverless platform.

## 8. What I didn't use

- **MCP servers:** none configured for this project. Kiro's built-in web fetch was enough to read the Devvit docs and config schema.
- **Kiro Powers:** not used.
- **Kiro Crew:** not used to build the game. Tandem Daily was built in Kiro IDE with the default agent. After the game was finished, I built a separate companion **Kiro Crew app**, [tandem-daily-crew](https://github.com/parth33320/tandem-daily-crew) (see §9).

## 9. Kiro Crew companion app

[**Tandem Daily Ops**](https://github.com/parth33320/tandem-daily-crew) is a Kiro Crew app (`app.json` manifest) that looks after the project unattended:

- **`tandem-qa` agent:** a custom Crew agent that runs the scripts below and reports in plain language. It never edits, deploys or posts.
- **`tandem-verify` skill:** runs this repo's full gate, or a 30-second quick check, and explains failures: the step, the test and the likely cause.
- **`radical-explain` skill:** breaks any word into its components using this repo's own `radicals.ts`, so answers match the game.
- **`false-friend-post` skill:** drafts a "false friend of the day" post for r/TandemDailyGame, for a human to publish.
- **`nightly-verify` cron:** runs the full suite at 02:00 and sends a Crew notification if the build breaks.

The skills call small Node scripts covered by `node:test`, so the agent reports real results instead of guessing.
