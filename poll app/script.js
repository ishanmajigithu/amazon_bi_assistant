const results = JSON.parse(localStorage.getItem("results")) || {
  "React": 0,
  "Vue": 0,
  "Angular": 0
};

let votedOpt = localStorage.getItem("votedOpt") || null;
let selectedOption = null;

const pollForm = document.getElementById('poll-form');
const pollResults = document.getElementById('poll-results');
const resetBtn = document.getElementById('reset-vote');
const modal = document.getElementById('vote-modal');
const chosenOptSpan = document.getElementById('chosen-option');
const confirmBtn = document.getElementById('confirm-vote');
const cancelBtn = document.getElementById('cancel-vote');
const radios = pollForm.querySelectorAll('input[type=radio][name=option]');

// Apply stored theme preference
if (localStorage.getItem('theme') === 'dark')
  document.body.classList.add('dark-mode');

// Show results on first load if voted
if(votedOpt) disableVote(true);
showResults();

radios.forEach(radio => {
  radio.onchange = () => { selectedOption = radio.value; };
});

// Handle vote confirmation (modal)
pollForm.onsubmit = e => {
  e.preventDefault();
  if (!selectedOption || votedOpt) return;
  chosenOptSpan.textContent = selectedOption;
  modal.style.display = 'flex';
};

confirmBtn.onclick = () => {
  results[selectedOption]++;
  localStorage.setItem("results", JSON.stringify(results));
  localStorage.setItem("votedOpt", selectedOption);

  disableVote(true);
  showResults();
  modal.style.display = 'none';
};

cancelBtn.onclick = () => {
  modal.style.display = 'none';
};

// Reset voting state
resetBtn.onclick = () => {
  votedOpt = null;
  selectedOption = null;
  localStorage.removeItem("votedOpt");
  radios.forEach(radio=>{ radio.checked = false; radio.disabled = false; });
  pollForm.querySelector('.vote-btn').disabled = false;
  showResults();
};

// Toggle Dark/Light mode
document.getElementById('toggle-theme').onclick = () => {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem("theme",
    document.body.classList.contains('dark-mode') ? 'dark' : 'light');
};

// Disable/enable voting
function disableVote(state) {
  radios.forEach(radio => radio.disabled = state);
  pollForm.querySelector('.vote-btn').disabled = state;
  if (state && votedOpt) { 
    radios.forEach(radio => { if (radio.value === votedOpt) radio.checked = true; });
  }
}

function showResults() {
  const totalVotes = Object.values(results).reduce((a,b) => a+b, 0);
  pollResults.innerHTML = "";

  Object.entries(results).forEach(([option, count]) => {
    const percent = totalVotes ? Math.round((count / totalVotes) * 100) : 0;
    pollResults.innerHTML += `
      <div>
        <span class="result-label">${option}: ${percent}% (${count} votes)</span>
        <div class="result-bar" style="width:${percent}%"></div>
      </div>
    `;
  });
}
