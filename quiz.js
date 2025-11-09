const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const questionElement = document.getElementById("question");
const answersContainer = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const timerElement = document.getElementById("timer");
const progressElement = document.getElementById("progress");
const finalScore = document.getElementById("final-score");
const accuracy = document.getElementById("accuracy");
const timeUsed = document.getElementById("time-used");
const usernameDisplay = document.getElementById("username-display");

let questions = [];
let currentIndex = 0;
let score = 0;
let total = 25;
let timer;
let timeLeft = 30;
let totalTimeUsed = 0;
let username = "";

// Local Math Questions
const mathQuestions = [
  { q: "What is 12 + 8?", options: ["18", "20", "22", "24"], correct: "20" },
  { q: "What is 15 × 3?", options: ["30", "35", "45", "40"], correct: "45" },
  { q: "What is 81 ÷ 9?", options: ["7", "8", "9", "10"], correct: "9" },
  { q: "What is 13 − 7?", options: ["5", "6", "7", "8"], correct: "6" },
  { q: "Solve: 9 × 9", options: ["72", "81", "90", "99"], correct: "81" },
  { q: "What is 25% of 200?", options: ["25", "50", "75", "100"], correct: "50" },
  { q: "Simplify: 8 + (3 × 2)", options: ["12", "13", "14", "10"], correct: "14" },
  { q: "What is 7²?", options: ["42", "48", "49", "56"], correct: "49" },
  { q: "What is 100 ÷ 5?", options: ["15", "20", "25", "30"], correct: "20" },
  { q: "Find: 3³", options: ["6", "9", "12", "27"], correct: "27" },
  { q: "What is 10% of 90?", options: ["9", "10", "11", "12"], correct: "9" },
  { q: "What is √64?", options: ["6", "7", "8", "9"], correct: "8" },
  { q: "Simplify: 18 ÷ 3 + 2", options: ["6", "7", "8", "9"], correct: "8" },
  { q: "What is 14 × 2?", options: ["26", "27", "28", "30"], correct: "28" },
  { q: "Solve: (5 + 3) × 2", options: ["14", "16", "18", "10"], correct: "16" },
  { q: "What is 4² + 3²?", options: ["24", "25", "26", "30"], correct: "25" },
  { q: "Find the average of 4, 8, 12.", options: ["6", "8", "10", "12"], correct: "8" },
  { q: "What is 60% of 50?", options: ["25", "30", "35", "40"], correct: "30" },
  { q: "Simplify: 5 × (4 + 2)", options: ["20", "25", "30", "35"], correct: "30" },
  { q: "Solve: 2 + 3 × 4", options: ["14", "16", "18", "12"], correct: "14" },
  { q: "What is 9 × 12?", options: ["100", "108", "96", "120"], correct: "108" },
  { q: "What is 50 ÷ 2?", options: ["20", "25", "30", "35"], correct: "25" },
  { q: "Find: (8 × 5) ÷ 2", options: ["15", "18", "20", "25"], correct: "20" },
  { q: "What is 6 + 7 × 2?", options: ["18", "19", "20", "21"], correct: "20" },
  { q: "Simplify: (9 − 3) × 2", options: ["10", "12", "14", "16"], correct: "12" }
];

document.getElementById("start-btn").addEventListener("click", () => {
  username = document.getElementById("username").value || "Guest";
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  // Shuffle local questions
  questions = shuffle([...mathQuestions]).slice(0, total);
  score = 0;
  currentIndex = 0;
  totalTimeUsed = 0;
  showQuestion();
});

function showQuestion() {
  clearState();
  const current = questions[currentIndex];
  questionElement.textContent = `Q${currentIndex + 1}. ${current.q}`;
  progressElement.textContent = `Question ${currentIndex + 1} / ${total}`;

let labels = ["A", "B", "C", "D"];  // ✅ ABCD labels

current.options.forEach((option, index) => {
  const btn = document.createElement("button");
  btn.classList.add("answer-btn");

  btn.innerHTML = `
    <span class="answer-label">${labels[index]}</span>
    <span>${option}</span>
  `;

  btn.addEventListener("click", () => selectAnswer(option, btn));
  answersContainer.appendChild(btn);
});

  startTimer();
}

function clearState() {
  clearInterval(timer);
  timeLeft = 30;
  timerElement.textContent = `⏱ ${timeLeft}s`;
  answersContainer.innerHTML = "";
  nextBtn.classList.add("hidden");
}

function selectAnswer(answer, button) {
  const current = questions[currentIndex];
  const correct = current.correct === answer;
  if (correct) score++;

  Array.from(answersContainer.children).forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === current.correct) btn.classList.add("correct");
    else if (btn.textContent === answer && !correct) btn.classList.add("wrong");
  });

  nextBtn.classList.remove("hidden");
  clearInterval(timer);
}

nextBtn.addEventListener("click", () => {
  totalTimeUsed += (30 - timeLeft);
  currentIndex++;
  if (currentIndex < total) showQuestion();
  else showResult();
});

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  usernameDisplay.textContent = `👋 ${username}, here’s your result:`;
  finalScore.textContent = `Score: ${score} / ${total}`;
  const percent = ((score / total) * 100).toFixed(1);
  accuracy.textContent = `Accuracy: ${percent}%`;
  timeUsed.textContent = `Total Time Used: ${totalTimeUsed.toFixed(1)} seconds`;
}

document.getElementById("restart-btn").addEventListener("click", () => {
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
});

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function startTimer() {
  timeLeft = 30;
  timerElement.textContent = `⏱ ${timeLeft}s`;
  timer = setInterval(() => {
    timeLeft--;
    timerElement.textContent = `⏱ ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      totalTimeUsed += 30;
      Array.from(answersContainer.children).forEach(btn => btn.disabled = true);
      nextBtn.classList.remove("hidden");
    }
  }, 1000);
}
// ---- Contact Form Toggle ----
const openContactForm = document.getElementById("openContactForm");
const contactFormSection = document.getElementById("contactFormSection");
const contactForm = document.getElementById("contactForm");

openContactForm.addEventListener("click", () => {
  contactFormSection.classList.toggle("hidden");
  contactFormSection.scrollIntoView({ behavior: "smooth" });
});

// ---- Contact Form Submission ----
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const contact = document.getElementById("contact").value;
  const feedback = document.getElementById("feedback").value;
  const rating = document.querySelector('input[name="rating"]:checked')?.value || "No rating";

  alert(
    `✅ Feedback Submitted!\n\nName: ${name}\nEmail: ${email}\nContact: ${contact}\nRating: ${rating}/5\nFeedback: ${feedback}`
  );

  contactForm.reset();
  contactFormSection.classList.add("hidden");
});
