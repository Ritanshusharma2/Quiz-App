const quizQuestions = [
  {
    question: 'What does HTML stand for?',
    options: ['Hyper Trainer Markup Language', 'Hyper Text Markup Language', 'Hyperlinks and Text Markup Language', 'Home Tool Markup Language'],
    answer: 1,
  },
  {
    question: 'Which keyword declares a constant in JavaScript?',
    options: ['let', 'var', 'const', 'static'],
    answer: 2,
  },
  {
    question: 'Which CSS property changes the text color?',
    options: ['background-color', 'font-size', 'color', 'margin'],
    answer: 2,
  },
  {
    question: 'Which method adds an element to the end of an array?',
    options: ['push()', 'pop()', 'shift()', 'unshift()'],
    answer: 0,
  },
  {
    question: 'What is the correct way to write an opening tag in HTML?',
    options: ['<tag>', '<tag />', '</tag>', '{tag}'],
    answer: 0,
  },
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('nextBtn');
const progressEl = document.getElementById('progress');
const progressTextEl = document.getElementById('progressText');
const resultBox = document.getElementById('resultBox');
const quizBox = document.getElementById('quizBox');
const scoreText = document.getElementById('scoreText');
const restartBtn = document.getElementById('restartBtn');

function showQuestion() {
  const quiz = quizQuestions[currentQuestion];
  questionEl.textContent = quiz.question;
  optionsEl.innerHTML = '';
  progressEl.style.width = `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;
  progressTextEl.textContent = `Question ${currentQuestion + 1} of ${quizQuestions.length}`;
  nextBtn.classList.add('hidden');

  quiz.options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = option;
    btn.addEventListener('click', () => checkAnswer(index, btn));
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selectedIndex, clickedButton) {
  const correctIndex = quizQuestions[currentQuestion].answer;
  const buttons = Array.from(optionsEl.querySelectorAll('.option-btn'));

  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === correctIndex) {
      button.classList.add('correct');
    }
    if (index === selectedIndex && index !== correctIndex) {
      button.classList.add('wrong');
    }
  });

  if (selectedIndex === correctIndex) {
    score += 1;
  }

  nextBtn.classList.remove('hidden');
}

function nextQuestion() {
  currentQuestion += 1;
  if (currentQuestion < quizQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizBox.classList.add('hidden');
  resultBox.classList.remove('hidden');
  scoreText.textContent = `You scored ${score} out of ${quizQuestions.length}.`;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  quizBox.classList.remove('hidden');
  resultBox.classList.add('hidden');
  showQuestion();
}

nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

showQuestion();
