const allQuestions = [
  { question: "Which planet is called the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], answer: "Mars" },
  { question: "Which is the longest river in the world?", options: ["Amazon", "Nile", "Ganga", "Mississippi"], answer: "Nile" },
  { question: "Who invented the telephone?", options: ["Edison", "Bell", "Newton", "Tesla"], answer: "Bell" },
  { question: "Gas released during photosynthesis?", options: ["Oxygen", "CO2", "Nitrogen", "Hydrogen"], answer: "Oxygen" },
  { question: "Which city is called the Pink City?", options: ["Delhi", "Jaipur", "Agra", "Mumbai"], answer: "Jaipur" },
  { question: "Father of Computers?", options: ["Charles Babbage", "Einstein", "Newton", "Galileo"], answer: "Charles Babbage" },
  { question: "Who discovered gravity?", options: ["Newton", "Einstein", "Tesla", "Copernicus"], answer: "Newton" },
  { question: "Which is the smallest continent?", options: ["Asia", "Europe", "Australia", "Africa"], answer: "Australia" },
  { question: "Which planet is farthest from Sun?", options: ["Earth", "Uranus", "Neptune", "Venus"], answer: "Neptune" },
  { question: "National animal of India?", options: ["Elephant", "Lion", "Tiger", "Peacock"], answer: "Tiger" },
  { question: "Which is largest ocean?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], answer: "Pacific" },
  { question: "Capital of Japan?", options: ["Tokyo", "Beijing", "Seoul", "Bangkok"], answer: "Tokyo" },
  { question: "What is H2O?", options: ["Oxygen", "Water", "Hydrogen", "Air"], answer: "Water" },
  { question: "Which festival is known as the festival of lights?", options: ["Holi", "Diwali", "Eid", "Christmas"], answer: "Diwali" },
  { question: "Which organ purifies blood in human body?", options: ["Heart", "Liver", "Kidney", "Lungs"], answer: "Kidney" }
];

let questions = [];
let currentQuestion = 0;
let score = 0;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function startQuiz() {
  // Copy and shuffle questions
  questions = [...allQuestions];
  shuffle(questions);
  questions = questions.slice(0, 10);

  document.getElementById("start-screen").classList.add("hide");
  document.getElementById("quiz").classList.remove("hide");
  currentQuestion = 0;
  score = 0;
  loadQuestion();
}

function loadQuestion() {
  let q = questions[currentQuestion];
  document.getElementById("question").innerText = q.question;
  let btns = document.querySelectorAll(".btn");
  btns.forEach((btn, index) => {
    btn.innerText = q.options[index];
    btn.disabled = false;
    btn.style.backgroundColor = "#3498db";
  });
  document.getElementById("next-btn").style.display = "none";
}

function checkAnswer(btn) {
  let selectedAnswer = btn.innerText;
  let correctAnswer = questions[currentQuestion].answer;
  if (selectedAnswer === correctAnswer) {
    score++;
    btn.style.backgroundColor = "#2ecc71";
  } else {
    btn.style.backgroundColor = "#e74c3c";
  }
  document.querySelectorAll(".btn").forEach(b => b.disabled = true);
  document.getElementById("next-btn").style.display = "inline-block";
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz").classList.add("hide");
  document.getElementById("result").classList.remove("hide");
  document.getElementById("score").innerText = score;
}

function restartQuiz() {
  document.getElementById("result").classList.add("hide");
  document.getElementById("start-screen").classList.remove("hide");
}

window.onload = () => {
  document.getElementById("quiz").classList.add("hide");
  document.getElementById("result").classList.add("hide");
};