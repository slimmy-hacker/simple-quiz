// ✅ Questions stored in an array (variables + data types)
let questions = [
  { question: "1. What is 2 + 2?", answer: "4" },
  { question: "2. What is the capital of Kenya?", answer: "Nairobi" },
  { question: "3. Which language runs in the browser?", answer: "JavaScript" }
];

let score = 0;

// ✅ Select elements
const quizDiv = document.getElementById("quiz");
const submitBtn = document.getElementById("submitBtn");
const scoreArea = document.getElementById("scoreArea");
const finalScore = document.getElementById("finalScore");
const restartBtn = document.getElementById("restartBtn");

// ✅ Function to load all questions
function loadQuiz() {
  quizDiv.innerHTML = ""; // clear quiz area
  scoreArea.classList.add("hidden");

  // ✅ Use forEach loop to generate questions dynamically
  questions.forEach((q, index) => {
    let questionBlock = document.createElement("div");
    questionBlock.innerHTML = `
      <p>${q.question}</p>
      <input type="text" id="answer${index}" placeholder="Your answer">
    `;
    quizDiv.appendChild(questionBlock);
  });
}

// ✅ Function to check all answers
function checkAnswers() {
  score = 0;

  // ✅ Loop through questions with forEach
  questions.forEach((q, index) => {
    let userAnswer = document.getElementById(`answer${index}`).value.trim();

    // ✅ Conditionals
    if (userAnswer.toLowerCase() === q.answer.toLowerCase()) {
      score++;
    }
  });

  // ✅ Display score
  finalScore.textContent = `You scored ${score} / ${questions.length}`;
  scoreArea.classList.remove("hidden");
}

// ✅ Restart quiz
function restartQuiz() {
  loadQuiz();
}

// ✅ Event listeners
submitBtn.addEventListener("click", checkAnswers);
restartBtn.addEventListener("click", restartQuiz);

// ✅ Initial load
loadQuiz();
