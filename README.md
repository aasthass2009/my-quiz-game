# QuizMaster ⚡

A fully featured, vanilla HTML/CSS/JavaScript quiz game — no frameworks, no dependencies. Built with a dark game-arena theme: neon glows, animated particle background, game fonts, and HUD-style UI.

---

## Pages

| Page | File | Description |
|---|---|---|
| Home | `index.html` | Choose category and difficulty, then start |
| Quiz | `quiz.html` | Play through 5 questions with timer and lifelines |
| Leaderboard | `leaderboard.html` | Hall of Fame — top 10 scores with filters |

## Features

- **4 categories** — Science, History, Sports, Movies
- **3 difficulty levels** — Easy, Medium, Hard
- **60 questions** — 5 per category per difficulty
- **Countdown timer** — 15 seconds per question with animated neon SVG ring (purple → orange → red)
- **Lifelines** — 50/50 (hides two wrong answers) and Skip (once each per game), styled as game power-ups
- **Score system** — base points + speed bonus for remaining time
- **Answer feedback** — neon green explosion flash on correct, red shake animation on wrong
- **Progress bar** — neon gradient XP-style bar tracking position through the 5 questions
- **Result modal** — dramatic victory/defeat screen with star rating (0–3 ⭐), final score, correct count, name input
- **Leaderboard** — persisted in `localStorage`, filterable by category and difficulty, top 10 shown with 🥇🥈🥉 medal ranks

## Scoring

| Difficulty | Base points | Time bonus (per second left) | Max score |
|---|---|---|---|
| Easy | 100 | +5 | 175 |
| Medium | 200 | +10 | 350 |
| Hard | 300 | +15 | 525 |

Skipped or timed-out questions score 0.

## File Structure

```
my-quiz-game/
├── index.html        # Home / setup screen
├── quiz.html         # Quiz gameplay screen
├── leaderboard.html  # Hall of Fame leaderboard
├── style.css         # Shared dark arena styles for all three pages
├── questions.js      # All 60 questions (global QUESTIONS object) — do not modify
└── script.js         # All quiz logic (timer, lifelines, scoring, localStorage)
```

## Running Locally

No build step needed — open `index.html` directly in any modern browser.

```bash
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

Or serve with any static file server:

```bash
npx serve .
python3 -m http.server 8080
```

## Design

- **Fonts** — [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) (logo, page titles) · [Righteous](https://fonts.google.com/specimen/Righteous) (UI, buttons, body) · [Orbitron](https://fonts.google.com/specimen/Orbitron) (HUD score, timer, leaderboard numbers)
- **Background** — `#0d0a1e` deep dark purple with radial gradient nebula + animated floating particles (canvas-based)
- **Grid overlay** — subtle 50px CSS grid pulse for the arena floor feel
- **Primary / brand** — `#b347ff` neon purple with box-shadow glow
- **Accent** — `#00f0ff` neon cyan (HUD elements, lifelines, score)
- **Difficulty colors** — Easy `#00ff88` (neon green) · Medium `#ff8c00` (neon orange) · Hard `#ff3030` (neon red)
- Fully responsive down to 320px

## Adding Questions

Questions live in `questions.js` under the global `QUESTIONS` object, organised as `QUESTIONS[category][difficulty]`. Each question follows this shape:

```js
{
  question: "Question text here?",
  options: ["Option A", "Option B", "Option C", "Option D"],
  answer: 0   // zero-based index of the correct option
}
```

To add a new category, add a key to `QUESTIONS` and a matching `.cat-card` button in `index.html`.
