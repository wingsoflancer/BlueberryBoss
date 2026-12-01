import { useEffect, useRef, useState } from 'react';
import { api, money, save } from '../api.js';
import { sfx } from '../sound.js';
import { ScoreTable } from './StartScreen.jsx';
import PriceChart from './PriceChart.jsx';

function rank(score, start) {
  if (score >= start * 50) return { title: 'Blueberry Tycoon', emoji: '👑' };
  if (score >= start * 35) return { title: 'Berry Boss', emoji: '🏆' };
  if (score >= start * 15) return { title: 'Smart Seller', emoji: '⭐' };
  if (score > start) return { title: 'Getting the Hang of It', emoji: '🌱' };
  return { title: 'Learning Lots', emoji: '📚' };
}

export default function GameOver({ game, onRestart }) {
  const [name, setName] = useState('');
  const [scores, setScores] = useState(null);
  const [error, setError] = useState('');
  const r = rank(game.score, game.settings.startMoney);
  const quizRight = game.quiz.right;
  const totalProfit = game.history.reduce((s, h) => s + h.profit, 0);
  const totalSpoiled = game.history.reduce((s, h) => s + h.spoiled, 0);

  const played = useRef(false);
  useEffect(() => {
    if (played.current) return;
    played.current = true;
    (game.broke ? sfx.wrong : sfx.fanfare)();
  }, [game.broke]);

  async function save(e) {
    e.preventDefault();
    try {
      setScores(await api.saveScore(game.id, name));
      save.clear(); // the game is finished and on the score board, so nothing to continue
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="gameover">
      <div className="card center">
        <div className="lesson-emoji">{game.broke ? '😢' : r.emoji}</div>
        <h1>{game.broke ? 'Out of money!' : r.title}</h1>
        {game.broke && <p>You ran out of money on day {game.day}. Every great business owner learns from mistakes!</p>}
        <p className="final">Final money: <b>{money(game.score)}</b></p>
        {game.debt > 0 && <p className="muted">That's after paying back the {money(game.debt)} you still owed the bank.</p>}
        <div className="result-grid">
          <div className="big"><div className="big-value">{money(totalProfit)}</div><div className="big-label">Total profit from selling</div></div>
          <div className="big"><div className="big-value">{quizRight} / {game.quiz.total}</div><div className="big-label">Quiz answers right</div></div>
          <div className="big"><div className="big-value">{totalSpoiled}</div><div className="big-label">Boxes wasted</div></div>
        </div>

        {!scores ? (
          <form onSubmit={save} className="save">
            <input placeholder="Your name" value={name} maxLength={20} onChange={(e) => setName(e.target.value)} />
            <button className="btn" type="submit">Save my score</button>
          </form>
        ) : (
          <>
            <h2>🏆 Top Bosses</h2>
            <ScoreTable scores={scores} />
          </>
        )}
        {error && <div className="error">⚠️ {error}</div>}
        <button className="btn btn-ghost" onClick={onRestart}>Play again</button>
      </div>
      <PriceChart history={game.history} startMoney={game.settings.startMoney} totalDays={game.totalDays} />
    </div>
  );
}
