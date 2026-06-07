/* ─── State ──────────────────────────────────────────────── */
const state = {
  category:    '',
  difficulty:  '',
  questions:   [],
  index:       0,
  score:       0,
  timeLeft:    15,
  timerId:     null,
  answered:    false,
  correctCount:0,
  lifelines: { fiftyFifty: true, skip: true }
};

const CIRCUMFERENCE = 2 * Math.PI * 45; // ≈ 282.74

/* ─── DOM refs ───────────────────────────────────────────── */
const dom = {
  catTag:      () => document.getElementById('cat-tag'),
  diffBadge:   () => document.getElementById('diff-badge'),
  scoreVal:    () => document.getElementById('score-val'),
  progressFill:() => document.getElementById('progress-fill'),
  timerArc:    () => document.getElementById('timer-arc'),
  timerNum:    () => document.getElementById('timer-num'),
  qMeta:       () => document.getElementById('q-meta'),
  qText:       () => document.getElementById('q-text'),
  optGrid:     () => document.getElementById('options-grid'),
  opts:        ()  => document.querySelectorAll('.option-btn'),
  btnFifty:    () => document.getElementById('btn-fifty'),
  btnSkip:     () => document.getElementById('btn-skip'),
  modal:       () => document.getElementById('result-modal'),
  finalScore:  () => document.getElementById('final-score'),
  finalCorrect:() => document.getElementById('final-correct'),
  playerName:  () => document.getElementById('player-name'),
  modalEmoji:  () => document.getElementById('modal-emoji'),
  modalTitle:  () => document.getElementById('modal-title'),
  modalSub:    () => document.getElementById('modal-sub'),
};

const CAT_LABELS = { science: '🔬 Science', history: '🏛️ History', sports: '⚽ Sports', movies: '🎬 Movies' };

/* ─── Init ───────────────────────────────────────────────── */
function init() {
  const params = new URLSearchParams(window.location.search);
  state.category   = params.get('category')   || 'science';
  state.difficulty = params.get('difficulty') || 'easy';

  // Validate category/difficulty exist
  if (!QUESTIONS[state.category] || !QUESTIONS[state.category][state.difficulty]) {
    window.location.href = 'index.html';
    return;
  }

  state.questions = QUESTIONS[state.category][state.difficulty];

  // Update header labels
  const catTag   = dom.catTag();
  const diffBadge= dom.diffBadge();
  if (catTag)    catTag.textContent    = CAT_LABELS[state.category];
  if (diffBadge) {
    diffBadge.textContent  = capitalize(state.difficulty);
    diffBadge.className    = 'diff-badge ' + state.difficulty;
  }

  loadQuestion(0);
}

/* ─── Load question ─────────────────────────────────────── */
function loadQuestion(idx) {
  state.index    = idx;
  state.answered = false;

  const q = state.questions[idx];

  // Restore options visibility
  dom.opts().forEach(btn => {
    btn.classList.remove('correct', 'wrong', 'hidden-opt');
    btn.style.visibility = '';
    btn.disabled = false;
  });

  // Progress bar: filled portion = questions done / total
  dom.progressFill().style.width = (idx / state.questions.length * 100) + '%';

  // Meta + text
  dom.qMeta().textContent = `Question ${idx + 1} of ${state.questions.length}`;
  dom.qText().textContent = q.question;

  // Options
  const letters = ['A','B','C','D'];
  dom.opts().forEach((btn, i) => {
    btn.querySelector('.opt-letter').textContent = letters[i];
    btn.querySelector('.opt-text').textContent   = q.options[i];
    btn.onclick = () => selectAnswer(i);
  });

  // Animate card
  const card = document.getElementById('question-card');
  card.classList.remove('fade-in');
  void card.offsetWidth; // reflow
  card.classList.add('fade-in');

  startTimer();
}

/* ─── Timer ──────────────────────────────────────────────── */
function startTimer() {
  clearInterval(state.timerId);
  state.timeLeft = 15;
  updateTimerUI(15);

  state.timerId = setInterval(() => {
    state.timeLeft--;
    updateTimerUI(state.timeLeft);

    if (state.timeLeft <= 0) {
      clearInterval(state.timerId);
      if (!state.answered) timeOut();
    }
  }, 1000);
}

function updateTimerUI(secs) {
  // Number
  dom.timerNum().textContent = secs;

  // Arc: stroke-dashoffset progresses from 0 → CIRCUMFERENCE as time runs out
  const offset = CIRCUMFERENCE * (1 - secs / 15);
  dom.timerArc().style.strokeDashoffset = offset;

  // Color
  let color;
  if (secs > 10)      color = 'var(--primary)';
  else if (secs > 5)  color = 'var(--medium)';
  else                color = 'var(--hard)';
  dom.timerArc().style.stroke = color;
  dom.timerNum().style.fill   = color;
}

/* ─── Answer selection ───────────────────────────────────── */
function selectAnswer(optIdx) {
  if (state.answered) return;
  state.answered = true;
  clearInterval(state.timerId);

  const q = state.questions[state.index];
  const correct = q.answer;
  const isRight = optIdx === correct;

  // Disable all options
  dom.opts().forEach((btn, i) => {
    btn.disabled = true;
    if (i === correct)                  btn.classList.add('correct');
    else if (i === optIdx && !isRight)  btn.classList.add('wrong');
  });

  if (isRight) {
    state.correctCount++;
    const base  = { easy: 100, medium: 200, hard: 300 }[state.difficulty];
    const bonus = { easy:   5, medium:  10, hard:  15 }[state.difficulty];
    state.score += base + state.timeLeft * bonus;
    dom.scoreVal().textContent = state.score;
  }

  setTimeout(advanceOrEnd, 1400);
}

function timeOut() {
  state.answered = true;
  const correct = state.questions[state.index].answer;
  dom.opts().forEach((btn, i) => {
    btn.disabled = true;
    if (i === correct) btn.classList.add('correct');
  });
  setTimeout(advanceOrEnd, 1400);
}

function advanceOrEnd() {
  if (state.index < state.questions.length - 1) {
    loadQuestion(state.index + 1);
  } else {
    // Fill progress bar fully
    dom.progressFill().style.width = '100%';
    showResultModal();
  }
}

/* ─── Lifelines ──────────────────────────────────────────── */
function useFiftyFifty() {
  if (!state.lifelines.fiftyFifty || state.answered) return;
  state.lifelines.fiftyFifty = false;

  const btn = dom.btnFifty();
  btn.disabled = true;
  btn.classList.add('used');

  const correct = state.questions[state.index].answer;
  const wrongIndices = [0,1,2,3].filter(i => i !== correct);

  // Shuffle and pick 2 to hide
  wrongIndices.sort(() => Math.random() - .5);
  const toHide = wrongIndices.slice(0, 2);

  dom.opts().forEach((btn, i) => {
    if (toHide.includes(i)) {
      btn.style.visibility = 'hidden';
      btn.disabled = true;
    }
  });
}

function useSkip() {
  if (!state.lifelines.skip || state.answered) return;
  state.lifelines.skip = false;
  state.answered = true;
  clearInterval(state.timerId);

  const btn = dom.btnSkip();
  btn.disabled = true;
  btn.classList.add('used');

  // Brief flash before moving on
  dom.opts().forEach(b => b.disabled = true);
  setTimeout(advanceOrEnd, 600);
}

/* ─── Result modal ───────────────────────────────────────── */
function showResultModal() {
  const pct = state.correctCount / state.questions.length;

  // Emoji + title + subtitle
  let emoji, title, sub;
  if (pct === 1)        { emoji = '🏆'; title = 'Perfect Score!';       sub = 'Absolute genius — flawless!'; }
  else if (pct >= 0.8)  { emoji = '🎉'; title = 'Brilliant!';           sub = 'Almost perfect — well done!'; }
  else if (pct >= 0.6)  { emoji = '😊'; title = 'Good Job!';            sub = 'Solid effort — keep it up!'; }
  else if (pct >= 0.4)  { emoji = '😅'; title = 'Nice Try!';            sub = 'Study up and try again!'; }
  else                  { emoji = '💪'; title = 'Keep Practicing!';     sub = 'You\'ll get there — don\'t give up!'; }

  dom.modalEmoji().textContent  = emoji;
  dom.modalTitle().textContent  = title;
  dom.modalSub().textContent    = sub;
  dom.finalScore().textContent  = state.score.toLocaleString();
  dom.finalCorrect().textContent= state.correctCount + '/' + state.questions.length;

  // Stars (1–3 based on correct answers)
  const stars = pct >= 0.8 ? 3 : pct >= 0.6 ? 2 : pct >= 0.4 ? 1 : 0;
  for (let i = 1; i <= 3; i++) {
    const el = document.getElementById('star' + i);
    if (el) el.classList.toggle('lit', i <= stars);
  }

  dom.modal().classList.add('active');
}

/* ─── Save score ─────────────────────────────────────────── */
function saveScore() {
  const input = dom.playerName();
  const name  = input.value.trim();

  if (!name) {
    input.classList.add('shake');
    setTimeout(() => input.classList.remove('shake'), 500);
    input.focus();
    return;
  }

  const entry = {
    name,
    score:          state.score,
    category:       state.category,
    difficulty:     state.difficulty,
    correctAnswers: state.correctCount,
    date:           new Date().toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' })
  };

  const scores = JSON.parse(localStorage.getItem('quizScores') || '[]');
  scores.push(entry);
  scores.sort((a, b) => b.score - a.score);
  localStorage.setItem('quizScores', JSON.stringify(scores.slice(0, 100)));

  window.location.href = 'leaderboard.html';
}

/* ─── Quit confirmation ──────────────────────────────────── */
function confirmQuit() {
  if (confirm('Quit the quiz? Your progress will be lost.')) {
    clearInterval(state.timerId);
    window.location.href = 'index.html';
  }
}

/* ─── Helpers ─────────────────────────────────────────────── */
function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* ─── Boot ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', init);
