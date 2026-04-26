const MAX_ATTEMPTS = 7;
let secret, attempts, score, gameOver, lowBound, highBound;

function init() {
  secret    = Math.floor(Math.random() * 100) + 1;
  attempts  = MAX_ATTEMPTS;
  gameOver  = false;
  lowBound  = 1;
  highBound = 100;

  document.getElementById('attempts-left').textContent = attempts;
  document.getElementById('history').innerHTML = '';
  document.getElementById('guess-input').value = '';
  document.getElementById('guess-input').disabled = false;
  document.getElementById('guess-btn').disabled  = false;
  document.getElementById('bar').style.width = '100%';
  document.getElementById('bar').style.background = 'var(--accent)';
  document.getElementById('low-hint').textContent  = 1;
  document.getElementById('high-hint').textContent = 100;
  setMessage('Make your first guess!', 'info');
}

function setMessage(text, type) {
  const el = document.getElementById('message');
  el.textContent = text;
  el.className = type;
}

function addChip(value, type) {
  const chip = document.createElement('span');
  chip.className = `guess-chip ${type}`;
  chip.textContent = value;
  document.getElementById('history').appendChild(chip);
}

function updateBar() {
  const pct = (attempts / MAX_ATTEMPTS) * 100;
  const bar  = document.getElementById('bar');
  bar.style.width = pct + '%';
  bar.style.background = pct > 50 ? 'var(--accent)'
                       : pct > 25 ? '#ff9f43'
                       :            'var(--accent2)';
}

function submitGuess() {
  if (gameOver) return;

  const input = document.getElementById('guess-input');
  const val   = parseInt(input.value);

  if (!val || val < 1 || val > 100) {
    setMessage('⚠ Enter a number between 1 and 100.', 'info');
    shake();
    return;
  }

  attempts--;
  document.getElementById('attempts-left').textContent = attempts;
  updateBar();

  if (val === secret) {
    const pts = attempts * 10 + 10;
    score += pts;
    document.getElementById('score-val').textContent = score;
    addChip(val, 'win');
    setMessage(`🎉 Correct! +${pts} pts. The number was ${secret}.`, 'win');
    endGame();
  } else if (val > secret) {
    highBound = Math.min(val - 1, highBound);
    addChip(val, 'high');
    setMessage('Too High! Try lower.', 'high');
  } else {
    lowBound = Math.max(val + 1, lowBound);
    addChip(val, 'low');
    setMessage('Too Low! Try higher.', 'low');
  }

  document.getElementById('low-hint').textContent  = lowBound;
  document.getElementById('high-hint').textContent = highBound;

  if (attempts === 0 && val !== secret) {
    setMessage(`Out of attempts! The number was ${secret}.`, ' you llose');
    endGame();
  }

  input.value = '';
  input.focus();
}

function endGame() {
  gameOver = true;
  document.getElementById('guess-input').addEventListener('click', submitGuess);
  document.getElementById('guess-btn').addEventListener('click', submitGuess);
}

function shake() {
  const card = document.getElementById('card');
  card.classList.remove('shake');
  void card.offsetWidth;
  card.classList.add('shake');
}

function restartGame() {
    document.getElementById('guess-input').disabled = false;
    document.getElementById('guess-btn').disabled = false;
    init();
  }
  

  document.getElementById('guess-btn').addEventListener('click', submitGuess);
  document.getElementById('restart-btn').addEventListener('click', restartGame);
  document.getElementById('guess-input').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') submitGuess();
  });
  
  init();