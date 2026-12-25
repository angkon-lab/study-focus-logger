let activeMinutes = 25;
let timeLeft = activeMinutes * 60;
let timerId = null;

const display = document.getElementById("timer-display");
const subjectInput = document.getElementById("subject-input");
const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");
const clearBtn = document.getElementById("clear-btn");
const modeBtns = document.querySelectorAll(".mode-btn");
const sessionList = document.getElementById("session-list");
const weeklySummary = document.getElementById("weekly-summary");

function getSessions() {
  return JSON.parse(localStorage.getItem("studySessions") || "[]");
}

function saveSession(subject, minutes) {
  const sessions = getSessions();
  sessions.unshift({
    subject: subject || "General",
    minutes,
    date: new Date().toISOString().split("T")[0],
  });
  localStorage.setItem("studySessions", JSON.stringify(sessions));
  renderUI();
}

function updateDisplay() {
  const mins = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const secs = String(timeLeft % 60).padStart(2, "0");
  display.textContent = `${mins}:${secs}`;
  document.title = `${mins}:${secs} - Study Focus Logger`;
}

function startTimer() {
  if (timerId) return;
  timerId = setInterval(() => {
    timeLeft--;
    updateDisplay();
    if (timeLeft <= 0) {
      clearInterval(timerId);
      timerId = null;
      if (activeMinutes === 25) {
        saveSession(subjectInput.value.trim(), activeMinutes);
      }
      resetTimer();
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerId);
  timerId = null;
}

function resetTimer() {
  pauseTimer();
  timeLeft = activeMinutes * 60;
  updateDisplay();
}

function renderUI() {
  const sessions = getSessions();

  // Render recent sessions
  if (sessions.length === 0) {
    sessionList.innerHTML = `<li class="empty-state">No sessions logged yet. Finish a 25m focus block to start!</li>`;
  } else {
    sessionList.innerHTML = sessions
      .slice(0, 8)
      .map(
        (s) => `
        <li class="session-item">
          <div>
            <strong>${s.subject}</strong>
            <div class="session-date">${s.date}</div>
          </div>
          <span>${s.minutes} min</span>
        </li>`
      )
      .join("");
  }

  // Render last 7 days summary
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 7);
  const cutoffStr = cutoff.toISOString().split("T")[0];

  const totals = {};
  sessions
    .filter((s) => s.date >= cutoffStr)
    .forEach((s) => {
      totals[s.subject] = (totals[s.subject] || 0) + s.minutes;
    });

  const entries = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  if (entries.length === 0) {
    weeklySummary.innerHTML = `<p class="empty-state">No study data in the last 7 days.</p>`;
  } else {
    const maxMins = Math.max(...entries.map((e) => e[1]));
    weeklySummary.innerHTML = entries
      .map(([subject, mins]) => {
        const pct = Math.round((mins / maxMins) * 100);
        return `
        <div class="summary-item">
          <div class="summary-meta">
            <span>${subject}</span>
            <span>${mins} min</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width: ${pct}%"></div>
          </div>
        </div>`;
      })
      .join("");
  }
}

modeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    modeBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeMinutes = Number(btn.dataset.minutes);
    resetTimer();
  });
});

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

clearBtn.addEventListener("click", () => {
  localStorage.removeItem("studySessions");
  renderUI();
});

updateDisplay();
renderUI();
