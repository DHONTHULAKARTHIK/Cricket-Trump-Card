// game/gameLogic.js — Server-side game engine

const cricketers = require('../data/cricketers');

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createGame(players) {
  const shuffled = shuffle(cricketers);
  const half = Math.floor(shuffled.length / 2); // 51 each

  return {
    player1: {
      id: players[0].id,
      name: players[0].name,
      cards: shuffled.slice(0, half)
    },
    player2: {
      id: players[1].id,
      name: players[1].name,
      cards: shuffled.slice(half)
    }
  };
}

function compareStats(card1, card2, category, statKey) {
  let val1, val2;

  if (category === 'batting') {
    val1 = card1.batting ? card1.batting[statKey] : null;
    val2 = card2.batting ? card2.batting[statKey] : null;
  } else {
    val1 = card1.bowling ? card1.bowling[statKey] : null;
    val2 = card2.bowling ? card2.bowling[statKey] : null;
  }

  // Handle N/A (null/undefined)
  const isNull1 = val1 === null || val1 === undefined;
  const isNull2 = val2 === null || val2 === undefined;
  if (isNull1 && isNull2) return 'tie';
  if (isNull1) return 'player2';
  if (isNull2) return 'player1';

  // Special: Best Bowling { wickets, runs }
  if (statKey === 'bestBowling') {
    if (val1.wickets !== val2.wickets) {
      return val1.wickets > val2.wickets ? 'player1' : 'player2';
    }
    if (val1.runs !== val2.runs) {
      return val1.runs < val2.runs ? 'player1' : 'player2';
    }
    return 'tie';
  }

  // Lower is better: bowling average & bowling SR
  if (category === 'bowling' && (statKey === 'average' || statKey === 'strikeRate')) {
    if (val1 < val2) return 'player1';
    if (val1 > val2) return 'player2';
    return 'tie';
  }

  // Normal: higher is better
  if (val1 > val2) return 'player1';
  if (val1 < val2) return 'player2';
  return 'tie';
}

function formatStatValue(card, category, statKey) {
  const section = category === 'batting' ? card.batting : card.bowling;
  if (!section) return null;
  const val = section[statKey];
  if (val === null || val === undefined) return null;
  if (statKey === 'bestBowling') return val;
  return val;
}

module.exports = { createGame, compareStats, formatStatValue };
