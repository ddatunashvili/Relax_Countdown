const WORK_MINUTES = 30;   // work session
const BREAK_MINUTES = 10;  // break session

let totalSeconds = WORK_MINUTES * 60;
let onBreak = false;

const timerEl = document.getElementById('timer');
const body = document.body;

function updateTimer() {
  if (totalSeconds <= 0) {
    if (!onBreak) {
      // Switch to break
      onBreak = true;
      totalSeconds = BREAK_MINUTES * 60;
      body.style.backgroundColor = 'red';
    } else {
      // Restart work session automatically
      onBreak = false;
      totalSeconds = WORK_MINUTES * 60;
      body.style.backgroundColor = 'purple';
    }
  }

  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  timerEl.textContent = `${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
  totalSeconds--;
}

// Initialize background
body.style.backgroundColor = 'purple';
timerEl.textContent = `${WORK_MINUTES}:00`;

setInterval(updateTimer, 1000);
