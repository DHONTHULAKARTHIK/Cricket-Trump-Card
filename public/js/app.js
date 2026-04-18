// public/js/app.js — Cricket Trump Cards Client

const socket = io();

// ── State ─────────────────────────────────────────────────────────────────────
const state = {
  playerName: '',
  roomCode: '',
  myId: '',
  opponentName: '',
  isMyTurn: false,
  myTopCard: null,
  nextCard: null,
  myCardCount: 0,
  oppCardCount: 0,
  poolCount: 0,
  waitingForNext: false,
  pendingNextCard: null,
  selectedMode: 'classic',
  timerLimit: 30,
  totalCards: 300,
  modeName: 'Classic'
};

// ── Timer State ───────────────────────────────────────────────────────────────
let turnTimerInterval;
let timeLeft = 30;

function restartClientTimer() {
  clearInterval(turnTimerInterval);
  timeLeft = state.timerLimit;
  const timerEl = document.getElementById('timerText');
  if (timerEl) {
    timerEl.style.display = 'inline-block';
    timerEl.textContent = `⏱️ ${timeLeft}s`;
    timerEl.style.color = 'inherit';
  }
  
  turnTimerInterval = setInterval(() => {
    timeLeft--;
    if (timerEl) {
      if (timeLeft >= 0) timerEl.textContent = `⏱️ ${timeLeft}s`;
      if (timeLeft <= 5) timerEl.style.color = '#ff5252';
    }
    if (timeLeft <= 0) {
      clearInterval(turnTimerInterval);
      if (timerEl) timerEl.style.display = 'none';
    }
  }, 1000);
}


// ── Country class map ─────────────────────────────────────────────────────────
const COUNTRY_CLASS = {
  'India':        'country-india',
  'Australia':    'country-australia',
  'England':      'country-england',
  'Pakistan':     'country-pakistan',
  'West Indies':  'country-westindies',
  'Sri Lanka':    'country-srilanka',
  'South Africa': 'country-southafrica',
  'New Zealand':  'country-newzealand'
};

// ── Stat Meta ─────────────────────────────────────────────────────────────────
const BATTING_STATS = [
  { key: 'innings',     label: 'Innings Played' },
  { key: 'runs',        label: 'Runs Scored' },
  { key: 'balls',       label: 'Balls Faced' },
  { key: 'average',     label: 'Batting Avg' },
  { key: 'strikeRate',  label: 'Strike Rate' },
  { key: 'notOuts',     label: 'Not Outs' },
  { key: 'highestScore',label: 'Highest Score' },
  { key: 'fifties',     label: 'Half Centuries' },
  { key: 'hundreds',    label: 'Centuries' }
];

const BOWLING_STATS = [
  { key: 'innings',     label: 'Bowl Innings' },
  { key: 'balls',       label: 'Balls Bowled' },
  { key: 'wickets',     label: 'Wickets' },
  { key: 'bestBowling', label: 'Best Bowling' },
  { key: 'average',     label: 'Bowl Avg ↓' },
  { key: 'economy',     label: 'Economy ↓' },
  { key: 'catches',     label: 'Catches Taken' }
];

// ── Section Management ────────────────────────────────────────────────────────
function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function goBack() {
  showSection('section-lobby');
}

// ── Lobby Actions ─────────────────────────────────────────────────────────────
function getPlayerName() {
  const name = document.getElementById('playerNameInput').value.trim();
  if (!name) { showToast('Please enter your name!'); return null; }
  return name;
}

// ── Mode Picking ─────────────────────────────────────────────────────────────
document.querySelectorAll('.mode-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    state.selectedMode = card.dataset.mode;
  });
});

function createRoom() {
  const name = getPlayerName();
  if (!name) return;
  state.playerName = name;
  console.log('Emitting create-room with mode:', state.selectedMode);
  socket.emit('create-room', { playerName: name, mode: state.selectedMode });
}

function showJoinSection() {
  const name = getPlayerName();
  if (!name) return;
  state.playerName = name;
  showSection('section-join');
  setTimeout(() => document.getElementById('roomCodeInput').focus(), 200);
}

function joinRoom() {
  const name = getPlayerName();
  if (!name) return;
  const code = document.getElementById('roomCodeInput').value.trim().toUpperCase();
  if (!code) { showToast('Please enter a room code!'); return; }
  
  state.playerName = name;
  socket.emit('join-room', { code, playerName: name });
}

function quitGame() {
  if (!confirm('Are you sure you want to quit the match? This will end the game for both players.')) return;
  socket.emit('quit-game');
  location.reload(); // Hard reset for the player who quits
}

function copyRoomCode() {
  if (!state.roomCode) return;
  navigator.clipboard.writeText(state.roomCode).then(() => {
    showToast('Room code copied! 📋');
  }).catch(() => {
    showToast('Code: ' + state.roomCode);
  });
}

function showJoinError(msg) {
  const el = document.getElementById('joinError');
  el.textContent = msg;
  el.style.display = 'block';
}

// ── Socket: Lobby events ──────────────────────────────────────────────────────
socket.on('room-created', ({ code }) => {
  state.roomCode = code;
  document.getElementById('roomCodeDisplay').textContent = code;
  showSection('section-create');
});

socket.on('join-error', ({ message }) => {
  showJoinError(message);
  showToast(message);
});

// ── Socket: Game Start ────────────────────────────────────────────────────────
socket.on('game-start', (data) => {
  state.myId           = data.yourId;
  state.opponentName   = data.opponentName;
  state.myTopCard      = data.yourTopCard;
  state.myCardCount    = data.yourCardCount;
  state.oppCardCount   = data.opponentCardCount;
  state.poolCount      = 0;
  state.isMyTurn       = data.isYourTurn;
  state.timerLimit     = data.timerLimit || 30;
  state.totalCards     = data.totalCards || 300;
  state.modeName       = data.modeName || 'Classic';

  // Update labels
  const modeBadge = document.getElementById('modeBadge');
  if (modeBadge) {
    modeBadge.textContent = state.modeName;
    modeBadge.style.display = 'inline-block';
  }
  document.getElementById('myNameLabel').textContent  = data.yourName || 'YOU';
  document.getElementById('oppNameLabel').textContent = data.opponentName || 'OPP';
  document.getElementById('yourLabel').textContent    = data.yourName || 'YOU';
  document.getElementById('oppLabel').textContent     = data.opponentName || 'OPPONENT';

  // Show game section
  showSection('section-game');

  // Render
  updateScores();
  renderYourCard(state.myTopCard, state.isMyTurn);
  showOppCardBack();
  updateStatus();
  restartClientTimer();
});

// ── Socket: Round Result ──────────────────────────────────────────────────────
socket.on('round-result', (data) => {
  state.waitingForNext = true;
  state.pendingNextCard = data.yourNextTopCard;
  state.myCardCount    = data.yourCardCount;
  state.oppCardCount   = data.opponentCardCount;
  state.poolCount      = data.poolCount;
  state.isMyTurn       = data.isYourTurn;
  state.nextCard       = data.yourNextTopCard;

  updateScores();
  showRoundResult(data);
  restartClientTimer();
});

// ── Socket: Opponent disconnected ─────────────────────────────────────────────
socket.on('opponent-disconnected', ({ playerName }) => {
  showToast(`😢 ${playerName} disconnected. Game ended.`);
  setTimeout(() => showSection('section-lobby'), 3000);
});

socket.on('opponent-quitted', ({ playerName }) => {
  showToast(`🚩 ${playerName} left the game! Match ended.`);
  setTimeout(() => {
    location.reload(); // Hard reset for the opponent
  }, 3000);
});

socket.on('not-your-turn', () => {
  showToast("It's not your turn!");
});

// ── Socket: Turn Timeout ──────────────────────────────────────────────────────
socket.on('turn-timeout', ({ newTurnId, timedOutPlayerId, timeouts }) => {
  state.isMyTurn = (state.myId === newTurnId);
  showToast(state.isMyTurn ? "Opponent timed out! Your turn! ⏱️" : "You timed out! Turn lost! ⏱️");
  
  if (timedOutPlayerId) {
    if (timedOutPlayerId === state.myId) {
       const el = document.getElementById('myMissesLabel');
       if (el) { el.style.display = 'block'; el.textContent = `Misses: ${timeouts}`; }
    } else {
       const el = document.getElementById('oppMissesLabel');
       if (el) { el.style.display = 'block'; el.textContent = `Misses: ${timeouts}`; }
    }
  }
  
  if (state.waitingForNext) {
    // If user got stuck on the round result modal, force it to hide and move forward
    nextRound();
  }
  
  restartClientTimer();
  updateStatus();
  renderYourCard(state.myTopCard, state.isMyTurn);
});

// ── Socket: Game Over Timeout (3 misses) ────────────────────────────────────────
socket.on('game-over-timeout', (data) => {
  state.isMyTurn = false;
  clearInterval(turnTimerInterval);
  const timerEl = document.getElementById('timerText');
  if (timerEl) timerEl.style.display = 'none';
  
  document.getElementById('roundResult').style.display = 'none';
  
  const youWon = data.winnerId === state.myId;
  showGameOver({
    youWon: youWon,
    winnerName: data.winnerName,
    isDraw: false,
    reason: youWon 
      ? `${data.loserName} missed 3 turns and forfeited!` 
      : "You missed 3 turns and were disqualified!"
  });
});

// ── Stat Picking ──────────────────────────────────────────────────────────────
function pickStat(category, key) {
  if (!state.isMyTurn || state.waitingForNext) return;
  socket.emit('pick-stat', { statCategory: category, statKey: key });
  // Disable further picks
  state.isMyTurn = false;
  setStatus('⏳ Comparing...', 'inactive');
  document.querySelectorAll('.stat-row.clickable').forEach(r => r.classList.remove('clickable'));
  clearInterval(turnTimerInterval);
  const timerEl = document.getElementById('timerText');
  if (timerEl) timerEl.style.display = 'none';
}

// ── Render: Your Card ─────────────────────────────────────────────────────────
function renderYourCard(card, clickable) {
  const el = document.getElementById('yourCard');
  if (!card) { el.innerHTML = '<div class="card-loading">No card</div>'; return; }
  el.innerHTML = buildCardHTML(card, clickable, 'your');
  el.classList.add('card-deal');
  setTimeout(() => el.classList.remove('card-deal'), 500);
}

function renderOppCard(card) {
  const el = document.getElementById('oppCard');
  if (!card) { el.innerHTML = '<div class="card-loading">—</div>'; return; }
  el.innerHTML = buildCardHTML(card, false, 'opp');
}

function showOppCardBack() {
  const inner = document.getElementById('oppCardInner');
  inner.classList.remove('flipped');
}

function flipOppCard(card) {
  renderOppCard(card);
  // Small delay then flip
  setTimeout(() => {
    document.getElementById('oppCardInner').classList.add('flipped');
  }, 100);
}

// ── Role → Avatar image ──────────────────────────────────────────────────────
const ROLE_IMAGES = {
  'Batsman':     '/assets/players/batsman.png',
  'Bowler':      '/assets/players/bowler.png',
  'All-rounder': '/assets/players/allrounder.png',
  'WK-Batsman':  '/assets/players/keeper.png'
};

// ── Build Card HTML ───────────────────────────────────────────────────────────
function buildCardHTML(card, clickable, side) {
  const countryClass = COUNTRY_CLASS[card.country] || '';
  const roleClass    = 'role-' + (card.role || 'batsman').toLowerCase().replace(/\s+/g, '-');
  const avatarSrc    = ROLE_IMAGES[card.role] || '/assets/players/batsman.png';

  const battingRows = BATTING_STATS.map(stat => {
    const raw = card.batting ? card.batting[stat.key] : null;
    const val = formatVal(raw, stat.key, 'batting');
    const isNA = val === 'N/A';
    const clickClass = clickable && !isNA ? 'clickable' : (clickable && isNA ? 'clickable na-stat' : '');
    const onclick = clickable && !isNA ? `onclick="pickStat('batting','${stat.key}')"` : '';
    return `<div class="stat-row ${clickClass}" data-cat="batting" data-key="${stat.key}" ${onclick}>
      <span class="stat-label">${stat.label}</span>
      <span class="stat-value ${isNA ? 'na' : ''}">${val}</span>
    </div>`;
  }).join('');

  const bowlingRows = BOWLING_STATS.map(stat => {
    const section = card.bowling;
    const raw = section ? section[stat.key] : null;
    const val = formatVal(raw, stat.key, 'bowling');
    const isNA = val === 'N/A';
    const clickClass = clickable && !isNA ? 'clickable' : (clickable && isNA ? 'clickable na-stat' : '');
    const onclick = clickable && !isNA ? `onclick="pickStat('bowling','${stat.key}')"` : '';
    return `<div class="stat-row ${clickClass}" data-cat="bowling" data-key="${stat.key}" ${onclick}>
      <span class="stat-label">${stat.label}</span>
      <span class="stat-value ${isNA ? 'na' : ''}">${val}</span>
    </div>`;
  }).join('');

  return `
    <div class="card-header ${countryClass}">
      <div class="card-avatar-wrapper">
        <img src="${avatarSrc}" class="player-avatar" alt="${card.name}" loading="lazy" />
      </div>
      <div class="card-info">
        <div class="card-flag-name">
          <span class="card-flag">${card.flag || '🏏'}</span>
          <div class="card-name">${card.name}</div>
        </div>
        <div class="card-meta">
          <span class="card-country">${card.country}</span>
          <span class="card-role ${roleClass}">${card.role}</span>
        </div>
      </div>
    </div>
    <div class="stats-container">
      <div class="stats-section">
        <div class="section-header">🏏 BATTING</div>
        ${battingRows}
      </div>
      <div class="stats-section">
        <div class="section-header">🎳 BOWLING</div>
        ${bowlingRows}
      </div>
    </div>`;
}

// ── Format Stat Values ────────────────────────────────────────────────────────
function formatVal(raw, key, category) {
  if (raw === null || raw === undefined) return 'N/A';

  if (key === 'bestBowling') {
    if (!raw || raw.wickets === undefined) return 'N/A';
    return `${raw.wickets}/${raw.runs}`;
  }

  if (typeof raw === 'number') {
    if (key === 'average' || key === 'economy') {
      return raw.toFixed(2);
    }
    if (raw >= 1000) return raw.toLocaleString();
    return raw.toString();
  }
  return raw.toString();
}

// ── Show Round Result ─────────────────────────────────────────────────────────
function showRoundResult(data) {
  const { yourCard, opponentCard, statCategory, statKey, youWon, isTie, gameOver,
          yourCardCount, opponentCardCount, poolCount } = data;

  // Flip opponent card
  flipOppCard(opponentCard);

  // Highlight stats on both cards
  setTimeout(() => {
    highlightStat('yourCard', statCategory, statKey, youWon ? 'winner' : (isTie ? 'tie' : 'loser'));
    highlightStat('oppCard', statCategory, statKey, youWon ? 'loser' : (isTie ? 'tie' : 'winner'));
  }, 750);

  // Build result UI
  const myVal    = getRawVal(yourCard, statCategory, statKey);
  const oppVal   = getRawVal(opponentCard, statCategory, statKey);
  const myValStr = formatVal(myVal, statKey, statCategory);
  const oppValStr = formatVal(oppVal, statKey, statCategory);

  const statMeta = [...BATTING_STATS, ...BOWLING_STATS].find(s => s.key === statKey);
  const statLabel = statMeta ? statMeta.label : statKey;
  const sectionLabel = statCategory === 'batting' ? '🏏 BATTING' : '🎳 BOWLING';

  document.getElementById('resultStatInfo').textContent = `${sectionLabel} — ${statLabel.replace(' ↓','')}`;

  const myClass  = youWon ? 'win' : (isTie ? '' : 'lose');
  const oppClass = youWon ? 'lose' : (isTie ? '' : 'win');

  document.getElementById('resultComparison').innerHTML = `
    <div class="cmp-player">
      <div class="cmp-name">${yourCard.name}</div>
      <div class="cmp-val ${myClass}">${myValStr}</div>
    </div>
    <div class="cmp-vs">VS</div>
    <div class="cmp-player">
      <div class="cmp-name">${opponentCard.name}</div>
      <div class="cmp-val ${oppClass}">${oppValStr}</div>
    </div>`;

  let detailText;
  const bannerEl = document.getElementById('resultBanner');
  if (isTie) {
    bannerEl.className = 'result-banner tie';
    bannerEl.textContent = '🤝 TIE!';
    detailText = `Both cards go to the pool (${poolCount} card${poolCount!==1?'s':''} pooled). Same player picks next.`;
  } else if (youWon) {
    bannerEl.className = 'result-banner win';
    bannerEl.textContent = '🏆 YOU WIN!';
    detailText = `You take ${poolCount > 0 ? poolCount + 2 : 2} cards! You now have ${yourCardCount} cards.`;
  } else {
    bannerEl.className = 'result-banner lose';
    bannerEl.textContent = '❌ YOU LOSE!';
    detailText = `${state.opponentName} takes the cards. You have ${yourCardCount} left.`;
  }
  document.getElementById('resultDetail').textContent = detailText;

  // Show modal after card flip
  setTimeout(() => {
    document.getElementById('roundResult').style.display = 'flex';
  }, 800);

  // Handle game over
  if (gameOver) {
    document.getElementById('btnNext').style.display = 'none';
    setTimeout(() => showGameOver(gameOver), 2000);
  }
}

function highlightStat(cardId, category, key, type) {
  const card = document.getElementById(cardId);
  if (!card) return;
  const rows = card.querySelectorAll('.stat-row');
  rows.forEach(row => {
    if (row.dataset.cat === category && row.dataset.key === key) {
      row.classList.remove('clickable');
      if (type === 'winner') { row.classList.add('winner-stat'); }
      else if (type === 'loser') { row.classList.add('loser-stat'); }
      else if (type === 'tie') { row.classList.add('highlighted'); }
    }
  });
}

function getRawVal(card, category, key) {
  if (category === 'batting') return card.batting ? card.batting[key] : null;
  return card.bowling ? card.bowling[key] : null;
}

// ── Next Round ────────────────────────────────────────────────────────────────
function nextRound() {
  document.getElementById('roundResult').style.display = 'none';
  document.getElementById('btnNext').style.display = '';
  state.waitingForNext = false;

  // Update your card with next top card
  if (state.nextCard) {
    state.myTopCard = state.nextCard;
    state.nextCard = null;
    renderYourCard(state.myTopCard, state.isMyTurn);
  }

  // Reset opponent card to face-down
  renderOppCard(null);
  showOppCardBack();

  updateScores();
  updateStatus();
}

// ── Game Over ─────────────────────────────────────────────────────────────────
function showGameOver(data) {
  const trophy   = document.getElementById('gameoverTrophy');
  const title    = document.getElementById('gameoverTitle');
  const sub      = document.getElementById('gameoverSub');

  if (data.isDraw) {
    trophy.textContent = '🤝';
    title.textContent  = 'DRAW!';
    title.style.background = 'linear-gradient(135deg, #a0b4c8, #ffffff)';
    title.style['-webkit-background-clip'] = 'text';
    title.style['-webkit-text-fill-color'] = 'transparent';
    sub.textContent = 'You both ran out of cards on a tie! It is a draw.';
  } else if (data.youWon) {
    trophy.textContent = '🏆';
    title.textContent  = 'YOU WIN!';
    title.style.background = 'linear-gradient(135deg, #ffd700, #ffe85c)';
    title.style['-webkit-background-clip'] = 'text';
    title.style['-webkit-text-fill-color'] = 'transparent';
    sub.textContent = data.reason || `Congratulations! You collected all ${state.totalCards} cards! 🎉`;
  } else {
    trophy.textContent = '😔';
    title.textContent  = 'YOU LOSE!';
    title.style.background = 'linear-gradient(135deg, #ff5252, #ff8a80)';
    title.style['-webkit-background-clip'] = 'text';
    title.style['-webkit-text-fill-color'] = 'transparent';
    sub.textContent = data.reason || `${data.winnerName} collected all ${state.totalCards} cards. Better luck next time!`;
  }
  
  setTimeout(() => {
    document.getElementById('gameoverOverlay').style.display = 'flex';
  }, 800);
}

function goHome() {
  document.getElementById('gameoverOverlay').style.display = 'none';
  // Transition back to lobby safely
  showSection('section-lobby');
  
  // Reload page to start with a completely fresh state
  setTimeout(() => {
    location.reload();
  }, 100);
}

// ── UI Helpers ────────────────────────────────────────────────────────────────
function updateScores() {
  document.getElementById('yourCardCount').textContent = state.myCardCount;
  document.getElementById('oppCardCount').textContent  = state.oppCardCount;
  document.getElementById('poolCount').textContent     = state.poolCount;

  // Animate pool if > 0
  if (state.poolCount > 0) {
    const el = document.getElementById('poolCount');
    el.classList.add('pool-pulse');
    setTimeout(() => el.classList.remove('pool-pulse'), 1800);
  }
}

function updateStatus() {
  const dot  = document.getElementById('statusDot');
  const text = document.getElementById('statusText');

  if (state.isMyTurn) {
    dot.className  = 'status-dot';
    text.textContent = '🏏 Your turn — click a stat to play!';
  } else {
    dot.className  = 'status-dot waiting';
    text.textContent = `⏳ Waiting for ${state.opponentName} to pick...`;
  }
}

function setStatus(msg, dotClass) {
  document.getElementById('statusDot').className = `status-dot ${dotClass || ''}`;
  document.getElementById('statusText').textContent = msg;
}

let toastTimer;
function showToast(msg, duration = 3000) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.style.display = 'block';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.style.display = 'none'; }, duration);
}

// ── Room code input: auto-uppercase ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const codeInput = document.getElementById('roomCodeInput');
  if (codeInput) {
    codeInput.addEventListener('input', function() {
      this.value = this.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    });
    codeInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') joinRoom();
    });
  }

  const nameInput = document.getElementById('playerNameInput');
  if (nameInput) {
    nameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') createRoom();
    });
    nameInput.focus();
  }
});
