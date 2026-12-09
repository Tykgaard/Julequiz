'use strict';

/* ================================================================
   Julefrokostquiz — lokal server
   Kør: node server.js   (fra denne mappe)
   Host:  http://localhost:PORT
   Spillere: http://<laptop-ip>:PORT/spil  (samme WiFi)
================================================================ */

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { QUESTIONS, CATEGORIES } = require('./questions');

const ROUND_TIME = 20;          // sekunder pr. spørgsmål
const POINTS_BASE = 1000;
const POINTS_BONUS = 500;
const PORTS_TO_TRY = [3000, 3001, 3002, 8080];

const PUBLIC_DIR = path.join(__dirname, 'public');

/* ---------------- spiltilstand ---------------- */
const state = {
  phase: 'lobby',               // lobby | question | reveal | scoreboard | podium
  players: [],
  qIndex: -1,
  question: null,
  endsAt: 0
};

let revealTimer = null;
let sseClients = [];            // { res, role }

function newId() {
  return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/* ---------------- snapshots til klienter ---------------- */
function playerView(p) {
  return {
    id: p.id, name: p.name, color: p.color, score: p.score,
    answered: p.answeredAt > 0,
    lastCorrect: p.lastCorrect, lastPoints: p.lastPoints
  };
}

function snapshot(includeAnswer) {
  const s = {
    serverTime: Date.now(),
    phase: state.phase,
    players: state.players.map(playerView),
    qIndex: state.qIndex,
    total: QUESTIONS.length
  };

  if (state.phase === 'question' || state.phase === 'reveal') {
    const q = state.question;
    const cat = CATEGORIES.find(c => c.id === q.cat) || { name: '', icon: '' };
    s.question = {
      catName: cat.name, catIcon: cat.icon,
      q: q.q, chain: q.chain || null, options: q.opts, media: q.media || null,
      endsAt: state.endsAt, duration: q.seconds || ROUND_TIME
    };
    if (state.phase === 'reveal') {
      s.reveal = { answer: q.a, fact: q.fact };
    }
  }

  if (state.phase === 'podium') {
    const ranked = state.players.slice().sort((a, b) => b.score - a.score);
    s.podium = ranked.map(p => ({ id: p.id, name: p.name, color: p.color, score: p.score }));
  }

  return s;
}

function broadcast() {
  const hostData = JSON.stringify(snapshot(true));
  const playerData = JSON.stringify(snapshot(false));
  for (const c of sseClients) {
    try {
      c.res.write('data: ' + (c.role === 'host' ? hostData : playerData) + '\n\n');
    } catch (e) { /* forbindelsen døde - fjernes ved close */ }
  }
}

function addSseClient(res, role) {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-store',
    'Connection': 'keep-alive',
    'Access-Control-Allow-Origin': '*'
  });
  res.write('retry: 2000\n\n');
  const client = { res, role };
  sseClients.push(client);
  // hold forbindelsen i live gennem WiFi-strømsparetilstande
  const ping = setInterval(() => {
    try { res.write(': ping\n\n'); } catch (e) { /* ignoreres */ }
  }, 25000);
  // send øjebliksbillede med det samme
  res.write('data: ' + JSON.stringify(snapshot(role === 'host')) + '\n\n');
  res.on('close', () => {
    clearInterval(ping);
    sseClients = sseClients.filter(c => c !== client);
  });
}

/* ---------------- spilflow ---------------- */
function startQuestion(i) {
  state.qIndex = i;
  state.question = QUESTIONS[i];
  state.phase = 'question';
  state.endsAt = Date.now() + (state.question.seconds || ROUND_TIME) * 1000;
  for (const p of state.players) {
    p.answeredAt = 0;
    p.lastChoice = -1;
    p.lastCorrect = null;
    p.lastPoints = 0;
  }
  clearTimeout(revealTimer);
  revealTimer = setTimeout(autoReveal, (state.question.seconds || ROUND_TIME) * 1000 + 400);
  broadcast();
}

function autoReveal() {
  if (state.phase !== 'question') return;
  state.phase = 'reveal';
  clearTimeout(revealTimer);
  broadcast();
}

function handleAnswer(id, choice) {
  if (state.phase !== 'question' || !state.question) return { ok: false };
  const p = state.players.find(x => x.id === id);
  if (!p || p.answeredAt > 0) return { ok: false };
  if (typeof choice !== 'number' || choice < 0 || choice > 3) return { ok: false };

  p.answeredAt = Date.now();
  p.lastChoice = choice;
  const remaining = Math.max(0, (state.endsAt - p.answeredAt) / 1000);
  p.lastCorrect = choice === state.question.a;
  p.lastPoints = p.lastCorrect
    ? POINTS_BASE + Math.round(POINTS_BONUS * remaining / (state.question.seconds || ROUND_TIME))
    : 0;
  p.score += p.lastPoints;
  broadcast();
  return { ok: true, correct: p.lastCorrect, points: p.lastPoints };
}

function joinPlayer(name) {
  name = String(name || '').trim().slice(0, 18);
  if (!name) return { ok: false, error: 'Skriv et navn' };
  const existing = state.players.find(p => p.name.toLowerCase() === name.toLowerCase());
  if (existing) return { ok: true, id: existing.id, color: existing.color };
  const colors = ['#e74c3c', '#3498db', '#2ecc71', '#9b59b6', '#f39c12', '#1abc9c', '#e91e63'];
  const color = colors[state.players.length % colors.length];
  const p = { id: newId(), name, color, score: 0, answeredAt: 0, lastChoice: -1, lastCorrect: null, lastPoints: 0 };
  state.players.push(p);
  broadcast();
  return { ok: true, id: p.id, color: p.color };
}

function resetGame() {
  state.phase = 'lobby';
  state.qIndex = -1;
  state.question = null;
  clearTimeout(revealTimer);
  for (const p of state.players) {
    p.score = 0;
    p.answeredAt = 0;
    p.lastChoice = -1;
    p.lastCorrect = null;
    p.lastPoints = 0;
  }
  broadcast();
}

/* ---------------- LAN-IP ---------------- */
function lanIp() {
  const ifaces = os.networkInterfaces();
  for (const name of Object.keys(ifaces)) {
    for (const iface of ifaces[name] || []) {
      if (iface.family === 'IPv4' && !iface.internal) return iface.address;
    }
  }
  return 'localhost';
}

/* ---------------- HTTP ---------------- */
function sendJson(res, obj, status = 200) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*'
  });
  res.end(JSON.stringify(obj));
}

function sendFile(res, file, type) {
  fs.readFile(path.join(PUBLIC_DIR, file), (err, data) => {
    if (err) { sendJson(res, { error: 'Ikke fundet' }, 404); return; }
    res.writeHead(200, { 'Content-Type': type + '; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(data);
  });
}

function readBody(req) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', chunk => {
      data += chunk;
      if (data.length > 10000) { req.destroy(); resolve({}); }
    });
    req.on('end', () => {
      try { resolve(JSON.parse(data || '{}')); } catch (e) { resolve({}); }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const p = url.pathname;

  if (p === '/api/events') {
    const role = url.searchParams.get('role') === 'host' ? 'host' : 'player';
    addSseClient(res, role);
    return;
  }

  if (p === '/api/info') {
    return sendJson(res, { url: 'http://' + lanIp() + ':' + server.address().port + '/spil' });
  }

  if (p === '/api/join' && req.method === 'POST') {
    const body = await readBody(req);
    return sendJson(res, joinPlayer(body.name));
  }

  if (p === '/api/answer' && req.method === 'POST') {
    const body = await readBody(req);
    return sendJson(res, handleAnswer(body.id, body.choice));
  }

  if (p === '/api/start' && req.method === 'POST') {
    if (state.players.length === 0) return sendJson(res, { ok: false, error: 'Ingen spillere endnu' });
    startQuestion(0);
    return sendJson(res, { ok: true });
  }

  if (p === '/api/lock' && req.method === 'POST') {
    autoReveal();
    return sendJson(res, { ok: true });
  }

  if (p === '/api/scoreboard' && req.method === 'POST') {
    if (state.phase === 'reveal') { state.phase = 'scoreboard'; broadcast(); }
    return sendJson(res, { ok: true });
  }

  if (p === '/api/next' && req.method === 'POST') {
    if (state.phase === 'reveal' || state.phase === 'scoreboard') {
      if (state.qIndex + 1 < QUESTIONS.length) startQuestion(state.qIndex + 1);
      else { state.phase = 'podium'; clearTimeout(revealTimer); broadcast(); }
    }
    return sendJson(res, { ok: true });
  }

  if (p === '/api/restart' && req.method === 'POST') {
    resetGame();
    return sendJson(res, { ok: true });
  }

  if (p === '/' || p === '/host') return sendFile(res, 'host.html', 'text/html');
  if (p === '/spil' || p === '/play') return sendFile(res, 'player.html', 'text/html');

  sendJson(res, { error: 'Ikke fundet' }, 404);
});

/* ---------------- start ---------------- */
let portIdx = 0;
function listen() {
  const port = PORTS_TO_TRY[portIdx];
  server.once('error', (err) => {
    if (err.code === 'EADDRINUSE' && portIdx < PORTS_TO_TRY.length - 1) {
      portIdx++;
      listen();
    } else {
      console.error('Kunne ikke starte serveren:', err.message);
      process.exit(1);
    }
  });
  server.listen(port, () => {
    const ip = lanIp();
    const base = 'http://' + ip + ':' + server.address().port;
    console.log('');
    console.log('  🎄 JULEFROKOSTQUIZZEN KØRER 🎄');
    console.log('  ────────────────────────────────────────');
    console.log('  Værts-skærm (denne laptop):   ' + base);
    console.log('  Spillere (telefoner):         ' + base + '/spil');
    console.log('  ────────────────────────────────────────');
    console.log('  Åbn værts-adressen i browseren - der er QR-kode til telefonerne.');
    console.log('  VIGTIGT: Telefoner og laptop skal være på SAMME WiFi-netværk.');
    console.log('');
  });
}
listen();
