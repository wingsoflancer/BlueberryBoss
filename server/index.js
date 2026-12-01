// =============================================================
//  THE SERVER  (Express)
//  React sends questions here, and we send answers back.
// =============================================================
import express from 'express';
import { randomUUID } from 'node:crypto';
import { readFile, writeFile, rename } from 'node:fs/promises';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { newGame, startDay, endDay, answerQuiz, quizStats, finalScore, boxesOnHand, liveView, SETTINGS } from './game.js';
import { publicLesson, lessonForDay } from './lessons.js';

const app = express();
app.use(express.json({ limit: '1mb' }));

const here = path.dirname(fileURLToPath(import.meta.url));

// Saved files live in /saves (outside the server folder, so saving doesn't restart the server while we code).
const SAVE_DIR = path.join(here, '..', 'saves');
mkdirSync(SAVE_DIR, { recursive: true });
const GAMES_FILE = path.join(SAVE_DIR, 'games.json');
const SCORES_FILE = path.join(SAVE_DIR, 'scores.json');
const OLD_SCORES_FILE = path.join(here, 'scores.json'); // where scores used to be saved

// =============================================================
//  SAVING GAMES
//  Every game is kept in memory AND written to saves/games.json,
//  so nothing is lost if the server restarts.
// =============================================================
const games = new Map();
const KEEP_DAYS = 30; // games nobody has touched for 30 days are cleaned up

function loadGames() {
  try {
    const data = JSON.parse(readFileSync(GAMES_FILE, 'utf8'));
    for (const [id, game] of Object.entries(data)) games.set(id, game);
    console.log(`💾 Loaded ${games.size} saved game${games.size === 1 ? '' : 's'}`);
  } catch {
    /* no save file yet */
  }
}

function pruneOldGames() {
  const cutoff = Date.now() - KEEP_DAYS * 24 * 60 * 60 * 1000;
  for (const [id, game] of games) if ((game.updatedAt || 0) < cutoff) games.delete(id);
}

let saveTimer = null;
let saving = false;
let saveAgain = false;

async function writeGames() {
  if (saving) {
    saveAgain = true;
    return;
  }
  saving = true;
  try {
    pruneOldGames();
    const json = JSON.stringify(Object.fromEntries(games));
    const tmp = `${GAMES_FILE}.tmp`;
    await writeFile(tmp, json);  // write to a temporary file first...
    try {
      await rename(tmp, GAMES_FILE); // ...then swap it in, so a crash can't leave a half-written save
    } catch {
      await writeFile(GAMES_FILE, json);
    }
  } catch (err) {
    console.error('Could not save games:', err.message);
  } finally {
    saving = false;
    if (saveAgain) {
      saveAgain = false;
      writeGames();
    }
  }
}

// Mark a game as changed and save soon (lots of quick changes = one save).
function touch(game) {
  if (game) game.updatedAt = Date.now();
  clearTimeout(saveTimer);
  saveTimer = setTimeout(writeGames, 150);
}

// Save right away if the server is being stopped.
function saveNow() {
  try {
    writeFileSync(GAMES_FILE, JSON.stringify(Object.fromEntries(games)));
  } catch {
    /* ignore */
  }
}
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    saveNow();
    process.exit(0);
  });
}

loadGames();

// What we send to the browser about a game.
function view(id, game) {
  return {
    id,
    day: game.day,
    totalDays: SETTINGS.totalDays,
    money: game.money,
    bank: game.bank,
    debt: game.debt,
    fancy: game.fancy,
    boxes: boxesOnHand(game),
    inventory: game.inventory,
    phase: game.phase,
    today: game.today,
    lesson: publicLesson(game.day),
    history: game.history,
    quizzes: game.quizzes,
    quiz: quizStats(game),
    broke: Boolean(game.broke),
    score: finalScore(game),
    settings: SETTINGS,
  };
}

function getGame(req, res) {
  const game = games.get(req.body.id);
  if (!game) {
    res.status(404).json({ error: 'Game not found. Start a new one!' });
    return null;
  }
  return game;
}

// ---- Start a new game ----
app.post('/api/new-game', (req, res) => {
  const id = randomUUID();
  const game = newGame();
  games.set(id, game);
  touch(game);
  res.json(view(id, game));
});

// ---- Continue a saved game ----
app.get('/api/game/:id', (req, res) => {
  const game = games.get(req.params.id);
  if (!game) return res.status(404).json({ error: 'No saved game found.' });
  res.json({ game: view(req.params.id, game), live: game.phase === 'selling' ? liveView(game) : null });
});

// ---- Open the stand: pay for things, get today's customers ----
app.post('/api/start-day', (req, res) => {
  const game = getGame(req, res);
  if (!game) return;
  try {
    const live = startDay(game, req.body);
    touch(game);
    res.json({ live, game: view(req.body.id, game) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ---- Close the stand: send the price changes, get the real result ----
app.post('/api/end-day', (req, res) => {
  const game = getGame(req, res);
  if (!game) return;
  try {
    const result = endDay(game, req.body.events);
    touch(game);
    res.json({ result, game: view(req.body.id, game) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ---- Answer the quiz ----
app.post('/api/quiz', (req, res) => {
  const game = getGame(req, res);
  if (!game) return;
  try {
    const lesson = lessonForDay(game.day);
    const day = game.day;
    const out = answerQuiz(game, lesson, Number(req.body.card) || 0, req.body.choice);
    touch(game);
    res.json({
      ...out,
      bonus: out.correct ? SETTINGS.quizBonus : 0,
      answers: game.quizzes[day],
      game: view(req.body.id, game),
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ---- High scores ----
async function loadScores() {
  for (const file of [SCORES_FILE, OLD_SCORES_FILE]) {
    try {
      return JSON.parse(await readFile(file, 'utf8'));
    } catch {
      /* try the next place */
    }
  }
  return [];
}

app.get('/api/scores', async (req, res) => {
  res.json(await loadScores());
});

app.post('/api/scores', async (req, res) => {
  const game = getGame(req, res);
  if (!game) return;
  if (game.phase !== 'over') return res.status(400).json({ error: 'Finish the game first!' });
  if (game.saved) return res.status(400).json({ error: 'Score already saved.' });

  const name = String(req.body.name || 'Mystery Player').trim().slice(0, 20) || 'Mystery Player';
  const quiz = quizStats(game);
  const scores = await loadScores();
  scores.push({ name, score: finalScore(game), quizRight: quiz.right, quizTotal: quiz.total, days: SETTINGS.totalDays, date: new Date().toISOString().slice(0, 10) });
  scores.sort((a, b) => b.score - a.score);
  const top = scores.slice(0, 10);
  await writeFile(SCORES_FILE, JSON.stringify(top, null, 2));
  game.saved = true;
  games.delete(req.body.id);
  touch();
  res.json(top);
});

// In "npm start" mode, also serve the built React game.
const dist = path.join(here, '..', 'client', 'dist');
app.use(express.static(dist));

const PORT = process.env.PORT || 3199;
app.listen(PORT, () => {
  console.log(`🫐 Blueberry server running on http://localhost:${PORT}`);
});
