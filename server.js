// server.js — Express + Socket.io multiplayer server

require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const { createGame, compareStats } = require('./game/gameLogic');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

app.use(express.static(path.join(__dirname, 'public')));

// ─── Room State ───────────────────────────────────────────────────────────────
const rooms = {};

const MODES_CONFIG = {
  classic:    { name: 'Classic',      deckSizeEach: 50, timeout: 30000 },
  blitz:      { name: 'Blitz',        deckSizeEach: 25, timeout: 15000 },
  pro:        { name: 'Pro',          deckSizeEach: 40, timeout: 25000 },
  quickmatch: { name: 'Quick Match',  deckSizeEach: 30, timeout: 25000 }
};

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

// ─── Socket Events ────────────────────────────────────────────────────────────
io.on('connection', (socket) => {
  console.log(`✅ Player connected: ${socket.id}`);

  // ── Create Room ──────────────────────────────────────────────────────────────
  socket.on('create-room', ({ playerName, mode = 'classic' }) => {
    let code;
    do { code = generateRoomCode(); } while (rooms[code]);

    rooms[code] = {
      code,
      status: 'waiting',
      players: [{ id: socket.id, name: playerName }],
      mode: mode,
      config: MODES_CONFIG[mode] || MODES_CONFIG.classic,
      game: null,
      pool: [],
      currentTurn: null
    };

    socket.join(code);
    socket.roomCode = code;
    socket.playerName = playerName;

    socket.emit('room-created', { code, playerName });
    console.log(`🏠 Room created: ${code} by ${playerName} [Mode: ${mode}]`);
  });

  // ── Join Room ────────────────────────────────────────────────────────────────
  socket.on('join-room', ({ code, playerName }) => {
    const room = rooms[code];

    if (!room) {
      socket.emit('join-error', { message: '❌ Room not found! Check the code.' });
      return;
    }
    if (room.players.length >= 2) {
      socket.emit('join-error', { message: '❌ Room is full! Try another code.' });
      return;
    }
    if (room.status !== 'waiting') {
      socket.emit('join-error', { message: '❌ Game already in progress!' });
      return;
    }

    room.players.push({ id: socket.id, name: playerName });
    socket.join(code);
    socket.roomCode = code;
    socket.playerName = playerName;

    // Start game
    const game = createGame(room.players, room.config.deckSizeEach);
    room.game = game;
    room.status = 'playing';
    // Random first turn
    room.currentTurn = Math.random() < 0.5 ? game.player1.id : game.player2.id;

    const p1 = game.player1;
    const p2 = game.player2;

    // Send personalised game-start to each player
    sendGameStart(p1.id, p2.id, room, p1, p2);
    sendGameStart(p2.id, p1.id, room, p2, p1);

    startTurnTimer(code);

    console.log(`🚀 Game started in room ${code}: ${p1.name} vs ${p2.name}`);
  });

  // ── Pick Stat ────────────────────────────────────────────────────────────────
  socket.on('pick-stat', ({ statCategory, statKey }) => {
    const code = socket.roomCode;
    const room = rooms[code];

    if (!room || room.status !== 'playing') return;
    if (socket.id !== room.currentTurn) {
      socket.emit('not-your-turn');
      return;
    }

    if (room.turnTimer) clearTimeout(room.turnTimer);

    const game = room.game;
    const p1 = game.player1;
    const p2 = game.player2;

    if (!p1.cards.length || !p2.cards.length) return;

    const card1 = p1.cards[0];
    const card2 = p2.cards[0];

    // Compare
    const result = compareStats(card1, card2, statCategory, statKey);

    // Shift top cards
    p1.cards.shift();
    p2.cards.shift();
    const bothCards = [card1, card2];

    let winnerId = null;
    if (result === 'player1') winnerId = p1.id;
    else if (result === 'player2') winnerId = p2.id;

    if (winnerId) {
      const winner = winnerId === p1.id ? p1 : p2;
      winner.cards.push(...bothCards, ...room.pool);
      room.pool = [];
      room.currentTurn = winnerId;
    } else {
      // Tie — pool grows, same picker continues
      room.pool.push(...bothCards);
    }

    let gameOver = null;
    if (p1.cards.length === 0 && p2.cards.length === 0) {
      gameOver = { winnerId: null, winnerName: 'Nobody (Draw)', isDraw: true };
    } else if (p1.cards.length === 0) {
      gameOver = { winnerId: p2.id, winnerName: p2.name };
    } else if (p2.cards.length === 0) {
      gameOver = { winnerId: p1.id, winnerName: p1.name };
    }

    if (gameOver) {
      room.status = 'finished';
      if (room.turnTimer) clearTimeout(room.turnTimer);
    } else {
      startTurnTimer(code);
    }

    // Emit round-result to each player individually
    emitRoundResult(p1.id, p2.id, room, card1, card2, statCategory, statKey, result, winnerId, gameOver, p1, p2);
    emitRoundResult(p2.id, p1.id, room, card2, card1, statCategory, statKey, result === 'player1' ? 'player2' : result === 'player2' ? 'player1' : 'tie', winnerId, gameOver, p2, p1);
  });

  // ── Quit Game ────────────────────────────────────────────────────────────────
  socket.on('quit-game', () => {
    const code = socket.roomCode;
    const room = rooms[code];
    if (!room) return;

    if (room.turnTimer) clearTimeout(room.turnTimer);
    
    // Notify opponent
    socket.to(code).emit('opponent-quitted', { playerName: socket.playerName });

    // Cleanup
    delete rooms[code];
    socket.leave(code);
    console.log(`🏳️ Player quitted room ${code}: ${socket.playerName}`);
  });

  // ── Disconnect ───────────────────────────────────────────────────────────────
  socket.on('disconnect', () => {
    const code = socket.roomCode;
    if (!code || !rooms[code]) return;

    const room = rooms[code];
    if (room.turnTimer) clearTimeout(room.turnTimer);
    
    const remaining = room.players.filter(p => p.id !== socket.id);

    if (remaining.length > 0) {
      io.to(code).emit('opponent-disconnected', { playerName: socket.playerName });
    }

    delete rooms[code];
    console.log(`❌ Player disconnected from room ${code}: ${socket.playerName}`);
  });
});

// ─── Helpers ──────────────────────────────────────────────────────────────────
function startTurnTimer(code) {
  const room = rooms[code];
  if (!room || room.status !== 'playing') return;

  if (room.turnTimer) clearTimeout(room.turnTimer);

  room.turnTimer = setTimeout(() => {
    if (room.status !== 'playing') return;

    const activePlayer = room.players.find(p => p.id === room.currentTurn);
    if (activePlayer) {
      activePlayer.timeouts = (activePlayer.timeouts || 0) + 1;
      
      if (activePlayer.timeouts >= 3) {
        room.status = 'finished';
        const opponent = room.players.find(p => p.id !== activePlayer.id);
        io.to(code).emit('game-over-timeout', {
          winnerId: opponent ? opponent.id : null,
          winnerName: opponent ? opponent.name : 'Opponent',
          loserName: activePlayer.name
        });
        return;
      }
    }
    
    // Time out! Swap turn
    const game = room.game;
    room.currentTurn = room.currentTurn === game.player1.id ? game.player2.id : game.player1.id;
    
    // Notify clients
    io.to(code).emit('turn-timeout', { 
      newTurnId: room.currentTurn,
      timedOutPlayerId: activePlayer ? activePlayer.id : null,
      timeouts: activePlayer ? activePlayer.timeouts : 0
    });
    
    // Restart timer for the new player
    startTurnTimer(code);
  }, room.config.timeout);
}

function sendGameStart(myId, oppId, room, myData, oppData) {
  const mySocket = io.sockets.sockets.get(myId);
  if (!mySocket) return;

  mySocket.emit('game-start', {
    yourId: myId,
    yourName: myData.name,
    opponentName: oppData.name,
    yourTopCard: myData.cards[0],
    yourCardCount: myData.cards.length,
    opponentCardCount: oppData.cards.length,
    poolCount: 0,
    isYourTurn: room.currentTurn === myId,
    totalCards: room.config.deckSizeEach * 2,
    timerLimit: room.config.timeout / 1000,
    modeName: room.config.name
  });
}

function emitRoundResult(myId, oppId, room, myCard, oppCard, statCategory, statKey, myResult, winnerId, gameOver, myData, oppData) {
  const mySocket = io.sockets.sockets.get(myId);
  if (!mySocket) return;

  const youWon = myResult === 'player1'; // from my perspective: player1 = me
  const isTie = myResult === 'tie';

  // Game over from my perspective
  let myGameOver = null;
  if (gameOver) {
    myGameOver = {
      youWon: gameOver.winnerId === myId,
      winnerName: gameOver.winnerName,
      isDraw: gameOver.isDraw || false
    };
  }

  mySocket.emit('round-result', {
    yourCard: myCard,
    opponentCard: oppCard,
    statCategory,
    statKey,
    youWon,
    isTie,
    isYourTurn: room.currentTurn === myId,
    yourCardCount: myData.cards.length,
    opponentCardCount: oppData.cards.length,
    poolCount: room.pool.length,
    yourNextTopCard: myData.cards[0] || null,
    gameOver: myGameOver
  });
}

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`\n🏏 Cricket Trump Card Server running on http://localhost:${PORT}\n`);
});
