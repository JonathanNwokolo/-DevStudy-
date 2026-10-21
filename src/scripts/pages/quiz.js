/* ============================================================
   quiz.js — Quiz interativo do DevStudy
   100% vanilla JS. Sem dependências. As perguntas ficam em
   src/content/quiz.json (publicado em content/quiz.json); aqui há
   apenas a lógica de renderização (seleção de tópico, feedback
   imediato e pontuação).
   ============================================================ */

let QUIZZES = {};
try {
  const response = await fetch('content/quiz.json');
  if (!response.ok) throw new Error('HTTP ' + response.status);
  QUIZZES = await response.json();
} catch (error) {
  console.error('Não foi possível carregar o quiz:', error);
  const topics = document.getElementById('quizTopics');
  if (topics) topics.textContent = 'Não foi possível carregar as perguntas do quiz. Recarregue a página.';
}

/* ---------- Estado ---------- */
let currentTopic = null;
let currentIndex = 0;
let score = 0;
let answered = false;

/* ---------- Elementos ---------- */
const topicScreen = document.getElementById("quizTopics");
const quizScreen = document.getElementById("quizCard");

function startQuiz(topicKey) {
  currentTopic = topicKey;
  currentIndex = 0;
  score = 0;
  topicScreen.style.display = "none";
  quizScreen.style.display = "block";
  renderQuestion();
}

function renderQuestion() {
  answered = false;
  const quiz = QUIZZES[currentTopic];
  const total = quiz.questions.length;
  const item = quiz.questions[currentIndex];

  const pct = Math.round((currentIndex / total) * 100);

  quizScreen.innerHTML = `
    <div class="quiz-progress"><div class="quiz-progress-bar" style="width:${pct}%"></div></div>
    <div class="quiz-meta">
      <span>${quiz.emoji} ${quiz.label}</span>
      <span>Questão ${currentIndex + 1} de ${total}</span>
    </div>
    <p class="quiz-question">${item.q}</p>
    <div class="quiz-options" id="quizOptions"></div>
    <div class="quiz-explanation" id="quizExplanation"></div>
    <div class="quiz-actions" id="quizActions"></div>
  `;

  const optionsBox = document.getElementById("quizOptions");
  item.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.textContent = opt;
    btn.addEventListener("click", () => selectOption(i, btn));
    optionsBox.appendChild(btn);
  });
}

function selectOption(i, btn) {
  if (answered) return;
  answered = true;

  const item = QUIZZES[currentTopic].questions[currentIndex];
  const optionButtons = document.querySelectorAll(".quiz-option");

  optionButtons.forEach((b, idx) => {
    b.disabled = true;
    if (idx === item.answer) b.classList.add("correct");
  });

  if (i === item.answer) {
    score++;
  } else {
    btn.classList.add("wrong");
  }

  const exp = document.getElementById("quizExplanation");
  // textContent: explicações citam tags (ex.: <main>) que não podem ser interpretadas como HTML.
  const verdict = document.createElement("strong");
  verdict.textContent = i === item.answer ? "✅ Correto!" : "❌ Quase lá!";
  exp.replaceChildren(verdict, ` ${item.explanation}`);
  exp.classList.add("show");

  const actions = document.getElementById("quizActions");
  const isLast = currentIndex === QUIZZES[currentTopic].questions.length - 1;
  const nextBtn = document.createElement("button");
  nextBtn.className = "btn btn-primary";
  nextBtn.textContent = isLast ? "Ver resultado 🏁" : "Próxima →";
  nextBtn.addEventListener("click", nextQuestion);
  actions.appendChild(nextBtn);
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex >= QUIZZES[currentTopic].questions.length) {
    renderResult();
  } else {
    renderQuestion();
  }
}

function renderResult() {
  const total = QUIZZES[currentTopic].questions.length;
  const pct = Math.round((score / total) * 100);
  let msg = "Continue estudando, você vai longe! 💪";
  if (pct === 100) msg = "Perfeito! Você dominou o assunto! 🏆";
  else if (pct >= 70) msg = "Muito bom! Quase lá! 🎉";
  else if (pct >= 40) msg = "Bom começo! Revise e tente de novo. 📚";

  quizScreen.innerHTML = `
    <div class="quiz-result">
      <div class="score">${score}/${total}</div>
      <p style="font-size:1.2rem;margin:.5rem 0 1.5rem;">${msg}</p>
      <div class="quiz-actions" style="justify-content:center;">
        <button class="btn btn-secondary" id="retryBtn">Refazer</button>
        <button class="btn btn-primary" id="backBtn">Escolher outro tema</button>
      </div>
    </div>
  `;
  document.getElementById("retryBtn").addEventListener("click", () => startQuiz(currentTopic));
  document.getElementById("backBtn").addEventListener("click", backToTopics);
}

function backToTopics() {
  quizScreen.style.display = "none";
  topicScreen.style.display = "grid";
}

/* ---------- Inicialização ---------- */
// Módulo com top-level await: roda depois do DOM pronto; não depende de DOMContentLoaded.
document.querySelectorAll(".quiz-topic-btn").forEach((btn) => {
  btn.addEventListener("click", () => startQuiz(btn.dataset.topic));
});
