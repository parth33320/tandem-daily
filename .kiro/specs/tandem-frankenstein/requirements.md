# Tandem Daily: Requirements

## Introduction

Tandem Daily is a five-card daily game that runs inside a Reddit post (Devvit Web). Each card shows a word written with characters shared by Chinese and Japanese; the player picks its meaning in the other language and learns whether the word is a **True Friend** (same meaning), **Half Friend** (related but shifted) or **False Friend** (a trap).

Radical analysis has its own spec: [`../radical-analyzer/`](../radical-analyzer/requirements.md).

## Glossary

- **Direction**: `zh2ja` (Chinese to Japanese), `ja2zh` (Japanese to Chinese), or `en` ("I speak neither").
- **Effective direction**: the `zh2ja`/`ja2zh` direction a card is actually graded in. Equal to the direction, except in `en` mode, where it is chosen per card.
- **Option set**: four answer strings, the index of the correct one, and the two indices 50/50 removes.

---

## Requirement 1: Start screen

**User story:** As a player, I want to choose how I play before starting, so the game matches the languages I know.

1. THE SYSTEM SHALL offer three direction radios labelled "Chinese to Japanese", "Japanese to Chinese" and "I speak neither", with "Chinese to Japanese" selected by default.
2. WHEN the player presses **Start Game**, THE SYSTEM SHALL start a game in the selected direction.
3. WHEN today's puzzle was already played, THE SYSTEM SHALL show "Today's streak saved", label the button **Play Again**, and start in practice mode (no score submission).
4. WHEN the player opens ☰ Menu → How to Play, THE SYSTEM SHALL show a dialog explaining scoring, the timer, the three lifelines, the three relationship types and "I speak neither" mode, closable with ✕ or "Got it".

## Requirement 2: Dealing

**User story:** As a player, I want five new words every game, so repeat plays stay interesting.

1. WHEN a game starts (including Play Again and after changing direction), THE SYSTEM SHALL deal five distinct words from the 308-word deck using a fresh 32-bit random seed.
2. THE SYSTEM SHALL never deal a False Friend as the first card.
3. FOR every card, THE SYSTEM SHALL build a Japanese option set and a Chinese option set, each with four case-insensitively unique options that include the correct meaning exactly at its `correct` index.
4. FOR False and Half Friends, THE SYSTEM SHALL include the other language's meaning as a distractor (the "trap").
5. IF `/api/daily` fails or takes longer than 8 seconds, THE SYSTEM SHALL deal an offline hand and remain fully playable.

## Requirement 3: Playing a card

**User story:** As a player, I want a clear question and fair grading in the direction I chose.

1. THE SYSTEM SHALL show the prompt "Guess the JAPANESE meaning" or "Guess the CHINESE meaning" for the card's effective direction.
2. WHEN the direction is `en`, THE SYSTEM SHALL resolve each card to `zh2ja` or `ja2zh` deterministically from the game seed and card index, and SHALL use that same direction for the prompt, options, grading, 50/50 and Hint.
3. THE SYSTEM SHALL show four answers in a vertical panel that fits a 375×667 phone with no scrolling.
4. WHEN the player picks an answer, THE SYSTEM SHALL grade it against the option set of the card's effective direction and ignore further picks for that card.
5. THE SYSTEM SHALL run a 15-second countdown per card. WHEN it reaches 0, THE SYSTEM SHALL reveal the card as unanswered. The player SHALL be able to switch the timer off and on at any time.
6. THE SYSTEM SHALL show the card's remaining worth (`+N pts`) and the running total (`Score: N/500`) beside the timer.

## Requirement 4: Lifelines

**User story:** As a player, I want help when I'm stuck, at a cost.

1. THE SYSTEM SHALL offer three single-use lifelines per card: ✂ **50/50** (−20), 🔬 **Observe Writing** (−20), 💡 **Hint** (−15).
2. WHEN 50/50 is used, THE SYSTEM SHALL disable two wrong answers and never the correct answer of the effective direction.
3. WHEN Observe Writing is used, THE SYSTEM SHALL pulse each radical component of the word in turn and show its emoji and meaning; for components whose meaning differs by language, it SHALL show the meaning for the effective direction.
4. WHEN Hint is used, THE SYSTEM SHALL show one fill-in-the-blank sentence in the effective direction's target language.
5. WHEN any lifeline is used, THE SYSTEM SHALL pause the countdown for 2 seconds.
6. A correct answer SHALL score 100 minus the cost of every lifeline used on that card, never below 0; a wrong or timed-out answer SHALL score 0.

## Requirement 5: "I speak neither" mode

**User story:** As someone who reads neither language, I want to learn characters from their shapes.

1. WHILE the direction is `en`, THE SYSTEM SHALL show the radical pulses and emoji pills on every card for free.
2. WHILE the direction is `en` AND Observe Writing has not been used, THE SYSTEM SHALL hide the English meanings of the radicals.

## Requirement 6: Reveal

**User story:** As a player, I want to understand the word after answering.

1. THE SYSTEM SHALL show, centred, the relation (True/Half/False Friend) and a Correct!/Wrong pill.
2. THE SYSTEM SHALL show the word once, both readings and both meanings side by side, the radical parts, and the fun fact.
3. THE SYSTEM SHALL NOT repeat the chosen answer text.
4. Next Card SHALL advance; on the fifth card the button SHALL read "See Final Score".

## Requirement 7: End of game

1. THE SYSTEM SHALL show a title by score (Perfect! / Good Job! / Keep Learning!), the score out of 500, the streak, and a 🟩/🟥 result row.
2. THE SYSTEM SHALL show a Similarity meter (share of True Friends among the five words), with a breakdown and a "?" tooltip explaining it.
3. THE SYSTEM SHALL offer Share Score to Comments (with loading, success and error states), Play Again, and Change Mode / Main Menu.

## Requirement 8: Reddit integration (server)

1. `GET /api/daily` SHALL return the day's puzzle number, cards, the user's streak, whether today was already played, and per-card community answer counts.
2. `POST /api/score` SHALL reject a second submission for the same day, extend the streak when yesterday was played (otherwise reset it to 1), record each answer for community stats, and set user flair (Tandem Player, Week Streak, Month Streak, Perfect Day, Tandem Master).
3. `POST /api/share` SHALL:
   - require a logged-in Reddit user (401 otherwise, with the message "Log in to Reddit to share your score");
   - accept only an integer score from 0 to 500 and a result row of at most five 🟩/🟥 (400 otherwise);
   - take the puzzle number and streak from the server, never from the client;
   - comment `Tandem Daily #N · S/500 🟩… · 🔥 K-day streak` as the user, or as the app prefixed with `u/<name>:` if the user hasn't granted comment permission.
4. WHEN a share fails, THE SYSTEM SHALL show the server's reason, and the player SHALL be able to retry; after a successful share the button SHALL lock.
5. Sharing SHALL wait for the end-of-game score submission, so the streak in the comment is current.

## Non-functional requirements

- Runs in Reddit's cross-origin iframe: no custom cursors, `navigateTo` instead of `window.location`.
- Every interactive element visible and in the viewport on 375×667 and 1280×800.
- No TypeScript `as` casts; untrusted JSON is validated with type guards.
- `npm run verify` (lint, types, unit, E2E, build) passes after every task.
