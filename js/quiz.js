/* ============================================================
   quiz.js — Quiz interativo do DevStudy
   100% vanilla JS. Sem dependências. Os dados das perguntas
   ficam no objeto QUIZZES; a lógica de renderização cuida do
   resto (seleção de tópico, feedback imediato e pontuação).
   ============================================================ */

const QUIZZES = {
  html: {
    label: "HTML",
    emoji: "🏗️",
    questions: [
      {
        q: "Qual tag define o conteúdo visível principal de uma página?",
        options: ["<head>", "<main>", "<title>", "<meta>"],
        answer: 1,
        explanation:
          "<main> representa o conteúdo principal e único da página. <head> guarda metadados (não visíveis).",
      },
      {
        q: "Qual atributo torna uma imagem acessível para leitores de tela?",
        options: ["title", "src", "alt", "aria"],
        answer: 2,
        explanation:
          "O atributo alt descreve a imagem para quem não pode vê-la e aparece se a imagem falhar ao carregar.",
      },
      {
        q: "Qual elemento é semanticamente correto para um menu de navegação?",
        options: ["<div>", "<nav>", "<section>", "<aside>"],
        answer: 1,
        explanation:
          "<nav> indica explicitamente uma seção de navegação, ajudando SEO e acessibilidade.",
      },
      {
        q: "Como se cria uma lista ordenada (numerada)?",
        options: ["<ul>", "<dl>", "<ol>", "<li>"],
        answer: 2,
        explanation:
          "<ol> = ordered list (numerada). <ul> é não ordenada e <li> é cada item da lista.",
      },
      {
        q: "Qual é a forma correta de declarar o tipo de documento HTML5?",
        options: [
          "<!DOCTYPE html5>",
          "<doctype html>",
          "<!DOCTYPE html>",
          "<html doctype>",
        ],
        answer: 2,
        explanation:
          "<!DOCTYPE html> é a declaração simplificada do HTML5, sempre na primeira linha.",
      },
    ],
  },
  css: {
    label: "CSS",
    emoji: "🎨",
    questions: [
      {
        q: "Qual propriedade alinha itens no eixo principal de um flex container?",
        options: ["align-items", "justify-content", "flex-wrap", "place-items"],
        answer: 1,
        explanation:
          "justify-content alinha no eixo principal; align-items alinha no eixo transversal.",
      },
      {
        q: "O que o seletor '.btn' seleciona?",
        options: [
          "O elemento <btn>",
          "O id 'btn'",
          "Elementos com class='btn'",
          "Atributos btn",
        ],
        answer: 2,
        explanation:
          "O ponto (.) seleciona classes. Para id usa-se # e para tag apenas o nome.",
      },
      {
        q: "Com box-sizing: border-box, a largura definida inclui:",
        options: [
          "Apenas o conteúdo",
          "Conteúdo + padding + border",
          "Conteúdo + margin",
          "Somente o padding",
        ],
        answer: 1,
        explanation:
          "border-box faz width/height incluírem padding e border — muito mais previsível para layouts.",
      },
      {
        q: "Qual unidade é relativa ao tamanho de fonte do elemento raiz (<html>)?",
        options: ["em", "px", "rem", "%"],
        answer: 2,
        explanation:
          "rem = root em. Sempre relativa ao font-size do <html>, diferente de em (relativa ao pai).",
      },
      {
        q: "Qual regra cria layout responsivo baseado na largura da tela?",
        options: ["@responsive", "@media", "@screen", "@viewport"],
        answer: 1,
        explanation:
          "@media (max-width: 768px) { ... } aplica estilos conforme características do dispositivo.",
      },
    ],
  },
  javascript: {
    label: "JavaScript",
    emoji: "⚡",
    questions: [
      {
        q: "Qual a diferença entre let e const?",
        options: [
          "Nenhuma",
          "const não pode ser reatribuída",
          "let tem escopo global",
          "const é mais lenta",
        ],
        answer: 1,
        explanation:
          "const cria uma referência que não pode ser reatribuída. let permite reatribuição. Ambas têm escopo de bloco.",
      },
      {
        q: "O que '===' faz a mais que '=='?",
        options: [
          "Compara também o tipo",
          "É mais rápido",
          "Converte strings",
          "Nada",
        ],
        answer: 0,
        explanation:
          "=== compara valor E tipo (estrita). '5' == 5 é true, mas '5' === 5 é false.",
      },
      {
        q: "Qual método transforma cada item de um array, retornando um novo array?",
        options: ["forEach", "filter", "map", "reduce"],
        answer: 2,
        explanation:
          "map() retorna um novo array com o resultado da função aplicada a cada item. forEach não retorna nada.",
      },
      {
        q: "O que 'async/await' resolve?",
        options: [
          "Estilização",
          "Trabalhar com código assíncrono de forma legível",
          "Loops infinitos",
          "Tipagem estática",
        ],
        answer: 1,
        explanation:
          "async/await é açúcar sintático sobre Promises, deixando código assíncrono parecido com código síncrono.",
      },
      {
        q: "Qual valor 'typeof null' retorna em JavaScript?",
        options: ["'null'", "'undefined'", "'object'", "'boolean'"],
        answer: 2,
        explanation:
          "É um bug histórico famoso: typeof null === 'object'. Vale lembrar para evitar surpresas.",
      },
    ],
  },
  git: {
    label: "Git",
    emoji: "🔀",
    questions: [
      {
        q: "Qual comando cria um snapshot das mudanças preparadas (staged)?",
        options: ["git add", "git commit", "git push", "git stage"],
        answer: 1,
        explanation:
          "git commit grava as mudanças do staging area no histórico. git add apenas prepara os arquivos.",
      },
      {
        q: "Como enviar commits locais para o repositório remoto?",
        options: ["git pull", "git fetch", "git push", "git clone"],
        answer: 2,
        explanation:
          "git push envia. git pull/fetch trazem mudanças do remoto para o local.",
      },
      {
        q: "Qual comando cria e muda para uma nova branch (Git moderno)?",
        options: [
          "git switch -c nome",
          "git branch nome",
          "git checkout nome",
          "git new nome",
        ],
        answer: 0,
        explanation:
          "git switch -c cria e troca. git branch só cria; git checkout -b também funciona (forma antiga).",
      },
      {
        q: "O que faz 'git pull'?",
        options: [
          "Só baixa sem aplicar",
          "fetch + merge",
          "Cria branch",
          "Apaga histórico",
        ],
        answer: 1,
        explanation:
          "git pull = git fetch (baixa) + git merge (integra) na sua branch atual.",
      },
    ],
  },
  http: {
    label: "HTTP",
    emoji: "🌐",
    questions: [
      {
        q: "Qual código de status indica 'Não Encontrado'?",
        options: ["200", "301", "404", "500"],
        answer: 2,
        explanation:
          "404 Not Found: o recurso não existe. 200 = OK, 301 = redirecionamento, 500 = erro do servidor.",
      },
      {
        q: "Qual método HTTP é usado para criar um novo recurso?",
        options: ["GET", "POST", "DELETE", "HEAD"],
        answer: 1,
        explanation:
          "POST envia dados para criar recursos. GET busca, PUT/PATCH atualizam, DELETE remove.",
      },
      {
        q: "Códigos 5xx representam:",
        options: [
          "Sucesso",
          "Erro do cliente",
          "Erro do servidor",
          "Redirecionamento",
        ],
        answer: 2,
        explanation:
          "5xx = erro no servidor (ex: 500, 503). 4xx = erro do cliente (ex: 404, 403).",
      },
    ],
  },
  typescript: {
    label: "TypeScript",
    emoji: "🔷",
    questions: [
      {
        q: "O que o TypeScript adiciona ao JavaScript?",
        options: [
          "Tipagem estática",
          "Um runtime próprio",
          "Banco de dados",
          "Servidor embutido",
        ],
        answer: 0,
        explanation:
          "TypeScript é um superset do JS que adiciona tipos estáticos verificados em tempo de compilação.",
      },
      {
        q: "Como tipar uma variável que só aceita números?",
        options: ["let x: number", "let x = num", "number x", "let x:: int"],
        answer: 0,
        explanation:
          "A sintaxe é 'nome: tipo'. Ex.: let idade: number = 30;",
      },
      {
        q: "O que define a 'forma' de um objeto em TS?",
        options: ["class", "interface", "enum", "module"],
        answer: 1,
        explanation:
          "interface (ou type) descreve a estrutura/contrato de um objeto. Ex.: interface User { nome: string }",
      },
      {
        q: "O que o TypeScript gera ao ser compilado?",
        options: ["Binário", "JavaScript", "WebAssembly", "HTML"],
        answer: 1,
        explanation:
          "O compilador (tsc) transpila .ts para .js puro, que roda em qualquer navegador/Node.",
      },
    ],
  },
  ia: {
    label: "IA",
    emoji: "🤖",
    questions: [
      {
        q: "O que significa a sigla LLM?",
        options: [
          "Large Language Model",
          "Linear Learning Machine",
          "Local Logic Module",
          "Long Loop Method",
        ],
        answer: 0,
        explanation:
          "LLM = Large Language Model (Grande Modelo de Linguagem). É o que está por trás de ChatGPT, Claude e Gemini.",
      },
      {
        q: "O que é um 'token' no contexto de LLMs?",
        options: [
          "Uma senha de acesso",
          "Um pedaço de texto que o modelo processa",
          "Um tipo de erro",
          "A resposta final",
        ],
        answer: 1,
        explanation:
          "Token é o 'pedaço' de texto (≈ 4 caracteres) que o modelo lê/gera. Você paga por token nas APIs de IA.",
      },
      {
        q: "Por que uma IA às vezes 'inventa' informações falsas?",
        options: [
          "Porque está com bug",
          "Porque prevê o texto mais provável, que nem sempre é verdade",
          "Porque a internet caiu",
          "Porque ficou sem memória",
        ],
        answer: 1,
        explanation:
          "Isso se chama alucinação: o modelo prevê o texto mais provável, não consulta um banco de fatos. Sempre verifique.",
      },
      {
        q: "Onde você deve guardar a API key de um serviço de IA?",
        options: [
          "No código do front-end",
          "Em uma variável de ambiente no back-end",
          "Em um comentário do HTML",
          "Em uma imagem",
        ],
        answer: 1,
        explanation:
          "A chave fica em variável de ambiente no servidor. Nunca no front-end — qualquer pessoa veria o código.",
      },
      {
        q: "Qual a relação entre IA, Machine Learning e Deep Learning?",
        options: [
          "São sinônimos",
          "Deep Learning ⊂ Machine Learning ⊂ IA",
          "IA ⊂ Machine Learning",
          "Não têm relação",
        ],
        answer: 1,
        explanation:
          "São camadas: Deep Learning é um tipo de Machine Learning, que por sua vez é uma forma de fazer IA.",
      },
      {
        q: "O que é a 'janela de contexto' de um modelo?",
        options: [
          "O tamanho da tela",
          "Quantos tokens ele 'lembra' de uma vez",
          "A velocidade da resposta",
          "O número de usuários",
        ],
        answer: 1,
        explanation:
          "É o limite de tokens (pergunta + histórico + resposta) que cabe de uma vez. Passou disso, o começo é esquecido.",
      },
      {
        q: "Qual é a melhor prática ao receber código gerado por IA?",
        options: [
          "Commitar direto sem ler",
          "Ler, entender e testar antes de usar",
          "Confiar 100% sempre",
          "Nunca usar",
        ],
        answer: 1,
        explanation:
          "Use a IA para acelerar, mas leia e teste o código. Código que você não entende vira dívida técnica.",
      },
    ],
  },
};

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
  exp.innerHTML = `<strong>${i === item.answer ? "✅ Correto!" : "❌ Quase lá!"}</strong> ${item.explanation}`;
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
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".quiz-topic-btn").forEach((btn) => {
    btn.addEventListener("click", () => startQuiz(btn.dataset.topic));
  });
});
