// How React talks to the Node server.
async function send(url, body) {
  const res = await fetch(url, {
    method: body ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Something went wrong');
  return data;
}

export const api = {
  newGame: () => send('/api/new-game', {}),
  startDay: (id, choices) => send('/api/start-day', { id, ...choices }),
  endDay: (id, events) => send('/api/end-day', { id, events }),
  quiz: (id, card, choice) => send('/api/quiz', { id, card, choice }),
  load: (id) => send(`/api/game/${encodeURIComponent(id)}`),
  scores: () => send('/api/scores'),
  saveScore: (id, name) => send('/api/scores', { id, name }),
};

export const money = (n) => `$${Number(n).toFixed(2)}`;

// Remember which game is yours, so you can continue after a refresh.
const SAVE_KEY = 'bb-save';
export const save = {
  get() {
    try {
      return localStorage.getItem(SAVE_KEY);
    } catch {
      return null;
    }
  },
  set(id) {
    try {
      localStorage.setItem(SAVE_KEY, id);
    } catch {
      /* storage blocked: you can still play, just not continue later */
    }
  },
  clear() {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch {
      /* ignore */
    }
  },
};
