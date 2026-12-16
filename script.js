const QUESTIONS = {
  web: [
    { q: "What does HTML stand for?", o: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language", "Home Text Markup Language"], a: 0 },
    { q: "Which CSS property changes the text colour?", o: ["font-style", "color", "text-align", "background"], a: 1 },
    { q: "Which keyword declares a block-scoped variable in JavaScript?", o: ["var", "int", "let", "dim"], a: 2 },
    { q: "PHP scripts are executed on the:", o: ["Browser", "Server", "Router", "Monitor"], a: 1 },
    { q: "Which SQL command retrieves data from a table?", o: ["GET", "FETCH", "SELECT", "OPEN"], a: 2 }
  ],
  general: [
    { q: "Which planet is known as the Red Planet?", o: ["Venus", "Mars", "Jupiter", "Saturn"], a: 1 },
    { q: "Capital of India?", o: ["Mumbai", "Kolkata", "New Delhi", "Chennai"], a: 2 },
    { q: "How many days are there in a leap year?", o: ["365", "364", "366", "360"], a: 2 },
    { q: "Who wrote the Indian national anthem?", o: ["R. Tagore", "B. Chatterjee", "S. Bose", "M. Gandhi"], a: 0 },
    { q: "Largest ocean on Earth?", o: ["Atlantic", "Indian", "Arctic", "Pacific"], a: 3 }
  ]
};
const TIME_PER_Q = 15, POINTS = 10;
let list = [], idx = 0, score = 0, correct = 0, timeLeft = 0, tId = null, answered = false;
 
const $ = id => document.getElementById(id);
function show(id) {
  ["start-screen", "quiz-screen", "result-screen", "board-screen"]
    .forEach(s => $(s).classList.toggle("hidden", s !== id));
}
function shuffle(a) { return a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]); }
 
function startQuiz() {
  const name = $("player-name").value.trim();
  if (!name) { alert("Please enter your name"); return; }
  list = shuffle(QUESTIONS[$("category").value]);
  idx = 0; score = 0; correct = 0;
  show("quiz-screen");
  loadQuestion();
}
function loadQuestion() {
  answered = false;
  const item = list[idx];
  $("q-counter").textContent = `Question ${idx + 1}/${list.length}`;
  $("live-score").textContent = `Score: ${score}`;
  $("progress-bar").style.width = (idx / list.length * 100) + "%";
  $("question").textContent = item.q;
  $("next-btn").classList.add("hidden");
  $("options").innerHTML = "";
  item.o.forEach((text, i) => {
    const b = document.createElement("button");
    b.textContent = text;
    b.onclick = () => selectAnswer(i);
    $("options").appendChild(b);
  });
  startTimer();
}
function startTimer() {
  clearInterval(tId);
  timeLeft = TIME_PER_Q;
  $("timer").textContent = `Time: ${timeLeft}s`;
  tId = setInterval(() => {
    timeLeft--;
    $("timer").textContent = `Time: ${timeLeft}s`;
    if (timeLeft <= 0) selectAnswer(-1);
  }, 1000);
}
function selectAnswer(i) {
  if (answered) return;
  answered = true;
  clearInterval(tId);
  const right = list[idx].a;
  const btns = $("options").children;
  for (let k = 0; k < btns.length; k++) {
    btns[k].disabled = true;
    if (k === right) btns[k].classList.add("correct");
  }
  if (i === right) { score += POINTS; correct++; }
  else if (i >= 0) btns[i].classList.add("wrong");
  $("live-score").textContent = `Score: ${score}`;
  $("next-btn").textContent = idx === list.length - 1 ? "Finish" : "Next";
  $("next-btn").classList.remove("hidden");
}
function nextQuestion() {
  idx++;
  if (idx < list.length) loadQuestion(); else finishQuiz();
}
function finishQuiz() {
  $("progress-bar").style.width = "100%";
  const total = list.length * POINTS;
  const pct = Math.round(score / total * 100);
  $("result-text").textContent = `${$("player-name").value.trim()}, your score is ${score}/${total}`;
  $("result-detail").textContent = `Correct: ${correct}, Wrong: ${list.length - correct}, Percentage: ${pct}%`;
  saveScore({ name: $("player-name").value.trim(), category: $("category").selectedOptions[0].text,
              score: score, date: new Date().toLocaleDateString() });
  show("result-screen");
}
 
/* Score tracking: PHP + MySQL, with localStorage as fallback */
async function saveScore(rec) {
  try {
    const r = await fetch("save_score.php", { method: "POST",
      headers: { "Content-Type": "application/json" }, body: JSON.stringify(rec) });
    if (!r.ok) throw new Error("server");
  } catch (e) {
    const data = JSON.parse(localStorage.getItem("scores") || "[]");
    data.push(rec);
    localStorage.setItem("scores", JSON.stringify(data));
  }
}
async function loadBoard() {
  let data;
  try {
    const r = await fetch("get_scores.php");
    if (!r.ok) throw new Error("server");
    data = await r.json();
  } catch (e) {
    data = JSON.parse(localStorage.getItem("scores") || "[]");
  }
  data.sort((a, b) => b.score - a.score);
  const body = document.querySelector("#board-table tbody");
  body.innerHTML = "";
  data.slice(0, 10).forEach((d, n) => {
    const tr = document.createElement("tr");
    [n + 1, d.name, d.category, d.score, d.date].forEach(v => {
      const td = document.createElement("td"); td.textContent = v; tr.appendChild(td);
    });
    body.appendChild(tr);
  });
  show("board-screen");
}
 
$("start-btn").onclick = startQuiz;
$("next-btn").onclick = nextQuestion;
$("restart-btn").onclick = () => show("start-screen");
$("board-btn").onclick = loadBoard;
$("board-btn2").onclick = loadBoard;
$("back-btn").onclick = () => show("start-screen");
