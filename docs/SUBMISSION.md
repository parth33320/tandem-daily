# Devpost submission text: Tandem Daily

Copy each section into the matching Devpost field. Replace the `<YouTube URL>` link before submitting.

---

## Tagline

A daily Reddit card game about the words Chinese and Japanese write the same but mean differently.

## Category

Frankenstein

## Inspiration

Chinese and Japanese share thousands of characters, so a reader of one language can "read" the other, until a shared word turns out to mean something else. 手紙 is a letter in Japanese and toilet paper in Chinese. 勉強 means studying in Japanese and something closer to "reluctantly" in Chinese. These false friends are where learners make their most confident mistakes. Most flashcard apps teach one language at a time, so the overlap itself rarely gets drilled. I wanted a short daily habit that targets exactly those words, in a place people already visit every day: a Reddit post.

## What it does

Tandem Daily is a five-card daily game that runs inside a Reddit post.

- **Pick a direction.** *Chinese to Japanese* or *Japanese to Chinese* shows you a word and asks for its meaning in the other language. *I speak neither* deals each card in a random direction and teaches the characters visually: each part of the character pulses red with an emoji for what it depicts.
- **Answer before the 15-second timer runs out**, or switch it off. Each card is worth 100 points, 500 per game. The top bar shows what the current card is still worth and your running score.
- **Use lifelines** that cost points: **50/50**; **Observe Writing**, which cycles through the character's components and names their meanings (e.g. 姉 = 女 woman + 市 market); and a fill-in-the-blank **Hint** sentence.
- **Learn on every reveal:** whether the word is a True, Half or False Friend, both readings and meanings, its radicals, and a fun fact.
- **Finish with a Similarity meter** showing how much the two languages agreed on today's words. Keep a daily streak, earn Reddit flair, and share your result as a comment.

Every game deals five fresh words from a 308-word bilingual deck. Every character in it has a hand-checked component breakdown.

## How we built it

- **Platform:** Reddit Devvit Web. A React 19 + Tailwind CSS front end runs in the post's iframe, and a Hono server on Devvit's serverless runtime uses Devvit Redis for streaks and community answer stats, and the Reddit API for flair and comments.
- **Data:** a hand-compiled 308-word Chinese–Japanese lexicon. Each word has two meaning sets, two example-sentence hints, a fun fact and a radical breakdown.
- **Radical engine:** a deterministic Kangxi radical and component analyzer (`radicals.ts`), shared by the Node build script (loaded as TypeScript directly), the client and the server. The generator refuses to build the deck if any character lacks a real breakdown.
- **Kiro:**
  - steering files encode the project's rules: test-ID contracts, mobile viewport limits, no type casts, small modules;
  - hooks block large rewrites and oversized files;
  - two specs (the game and the radical engine) with EARS-style acceptance criteria;
  - a full verification run after every task.

  Details: [`docs/KIRO.md`](KIRO.md).
- **Testing:** 210 Vitest tests, including **property-based tests with fast-check**, plus Playwright scenarios run on both a phone (375×667) and a desktop (1280×800).

## Challenges we ran into

- **Fitting a full exam card on a phone inside a Reddit iframe.** The word, prompt, timer, score, three lifelines and four answers all have to stay on screen at 375×667. Playwright checks this on every card.
- **Grading two languages at once.** Each card has separate Japanese and Chinese answer sets. Scoring, 50/50, hints and the reveal must all agree on which set the player is using, including in the random-direction mode.
- **Randomness that is actually random.** The first per-card direction formula could only produce two patterns for a whole game, and an earlier bug re-served the same daily hand when you changed mode. Tests caught both.
- **Radical data for every character.** Building a decomposition table that covers the whole deck and testing it automatically, so a wrong mapping (夫 is not built on 女) can't ship.
- **Early on, every prompt could break something else.** The fix was process, not code: stable test IDs, a one-command verify gate, and steering rules the agent always follows.

## Accomplishments that we're proud of

- A complete, polished product: three modes, three lifelines, streaks, flair, sharing, and a How to Play guide.
- Full radical coverage of the deck: from 178 characters without a real breakdown to zero, enforced by the build.
- The *I speak neither* mode, which makes the game playable, and educational, for people who read neither language.
- A test suite that plays every mode to the end screen on two screen sizes, and property tests that check every possible hand rather than a few examples.

## What we learned

- **Steering beats repeating yourself.** Writing a rule once ("never remove a `data-testid`", "verify after every task") was worth more than any single prompt. Redesigns stopped breaking things.
- **Specs make bugs visible.** Writing "grade against the card's effective direction" as a requirement turned a vague worry into a test that failed until the code was right.
- **Test your tests.** A property test that never reaches the interesting states passes for the wrong reason. Deliberately breaking the code and watching the test fail is the only way to know it works.

## What's next for Tandem Daily

- Turning on the live multiplayer rooms that are already built and tested, once they've been play-tested on Reddit.
- Community-submitted word pairs (the app already validates submissions).
- More language pairs that share a script, such as Korean hanja.

## Built with

React, TypeScript, Tailwind CSS, Framer Motion, Hono, Reddit Devvit Web, Devvit Redis, Web Audio API, Vite, Vitest, Testing Library, fast-check, Playwright, Kiro.

## Links

- **App (Reddit post):** https://www.reddit.com/r/TandemDailyGame/comments/1ycwe19/tandemdaily/
- **Subreddit:** https://www.reddit.com/r/TandemDailyGame/
- **GitHub:** https://github.com/parth33320/tandem-daily
- **Demo video:** `<YouTube URL>`

## Testing instructions for judges (private field)

**No login is needed to play.** Log in to Reddit only if you want to save a streak or try Share.

1. Open https://www.reddit.com/r/TandemDailyGame/comments/1ycwe19/tandemdaily/ on a **desktop browser** or in the **Reddit mobile app**. (Reddit's mobile *website* may show "This community has not been reviewed" because the subreddit is new. That screen comes from Reddit, not the app.)
2. Click **Play Today's 5 Cards** to open the full game.
3. Pick a direction (try **I speak neither** to see the radical pulses) and press **Start Game**.
4. Use the lifelines on a card, answer, and read the reveal. After five cards you reach the end screen.
5. Logged in, **Share Score to Comments** posts your result as you (e.g. `180/500 🟩🟩🟩🟥🟩`). Logged out, it explains that sharing needs a login.
6. To run it locally without Reddit: `npm install && npm run dev:local`, then open `http://127.0.0.1:5173/game.html`.
