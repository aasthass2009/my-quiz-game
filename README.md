# QuizMaster ⚡

A fully featured, vanilla HTML/CSS/JavaScript quiz game — no frameworks, no dependencies.

---

## Screenshots

| Home | Quiz | Leaderboard |
|---|---|---|
| ![Home screen](screenshots/home.png) | ![Quiz screen](screenshots/quiz.png) | ![Leaderboard](screenshots/leaderboard.png) |

---

## Pages

| Page | File | Description |
|---|---|---|
| Home | `index.html` | Choose category and difficulty, then start |
| Quiz | `quiz.html` | Play through 5 questions with timer and lifelines |
| Leaderboard | `leaderboard.html` | Top 10 scores with filters |

## Features

- **4 categories** — Science, History, Sports, Movies
- **3 difficulty levels** — Easy, Medium, Hard
- **60 questions** — 5 per category per difficulty
- **Countdown timer** — 15 seconds per question with animated SVG ring (purple → orange → red)
- **Lifelines** — 50/50 (hides two wrong answers) and Skip (once each per game)
- **Score system** — base points + speed bonus for remaining time
- **Answer feedback** — instant green/red highlight on selection
- **Progress bar** — tracks position through the 5 questions
- **Result modal** — star rating (0–3 ⭐), final score, correct count, name input
- **Leaderboard** — persisted in `localStorage`, filterable by category and difficulty, top 10 shown with medal ranks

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
├── leaderboard.html  # Score leaderboard
├── style.css         # Shared styles for all three pages
├── questions.js      # All 60 questions (global QUESTIONS object)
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

- **Fonts** — [Gorditas](https://fonts.google.com/specimen/Gorditas) (headings/UI) · [Playwrite GB J](https://fonts.google.com/specimen/Playwrite+GB+J) (question text/accents)
- **Primary color** — `#6c63ff` (purple)
- **Background** — `#f0f4ff` (light blue-gray)
- **Difficulty colors** — Easy `#22c55e` · Medium `#f97316` · Hard `#ef4444`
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

To add a new category, add a key to `QUESTIONS` and a matching card in `index.html`.
