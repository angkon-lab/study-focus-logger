let timeLeft = 25 * 60;
let timerId = null;

const display = document.getElementById("timer-display");
const subjectInput = document.getElementById("subject-input");

function updateDisplay() {
  const mins = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const secs = String(timeLeft % 60).padStart(2, "0");
  display.textContent = `${mins}:${secs}`;
}

function saveSession(subject, minutes) {
  const sessions = JSON.parse(localStorage.getItem("studySessions") || "[]");
  sessions.push({
    subject: subject || "General",
    minutes,
    date: new Date().toISOString().split("T")[0],
  });
  localStorage.setItem("studySessions", JSON.stringify(sessions));
}

function startTimer() {
  if (timerId) return;
  timerId = setInterval(() => {
    timeLeft--;
    updateDisplay();
    if (timeLeft <= 0) {
      clearInterval(timerId);
      timerId = null;
      saveSession(subjectInput.value.trim(), 25);
      alert("Focus session logged!");
      resetTimer();
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timerId);
  timerId = null;
  timeLeft = 25 * 60;
  updateDisplay();
}
