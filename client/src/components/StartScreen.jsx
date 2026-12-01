import { useEffect, useState } from 'react';
import { api, money, save } from '../api.js';
import Scene from '../art/Scene.jsx';
import Person from '../art/Person.jsx';

export default function StartScreen({ onStart, onContinue, error, muteButton }) {
  const [scores, setScores] = useState([]);
  const [saved, setSaved] = useState(null); // a saved game you can continue

  useEffect(() => {
    api.scores().then(setScores).catch(() => {});
    const id = save.get();
    if (id) {
      api.load(id)
        .then((data) => (data.game.phase === 'over' && data.game.saved ? save.clear() : setSaved(data)))
        .catch(() => save.clear()); // that game doesn't exist any more
    }
  }, []);

  function startNew() {
    if (saved && !window.confirm('Start a brand new game? Your saved game will be replaced.')) return;
    onStart();
  }

  const g = saved?.game;

  return (
    <div className="start">
      <div className="start-mute">{muteButton}</div>
      <div className="start-hero">
        <h1>🫐 Blueberry Boss</h1>
        <p>Run your own blueberry stand for 21 days. Buy berries, pick a price,
          watch customers decide live, and learn how real businesses make money!</p>
      </div>

      <Scene weather="sunny" boxes={9} price={8} sign>
        <div className="cust cust-still" style={{ '--spot': '40%', bottom: '4%' }}><Person look={23} carrying /></div>
        <div className="cust cust-still" style={{ '--spot': '58%', bottom: '8%' }}><Person look={102} kid /></div>
      </Scene>

      {g && (
        <div className="card continue">
          <div>
            <div className="continue-title">💾 Saved game</div>
            <div className="muted">
              Day {Math.min(g.day, g.totalDays)} of {g.totalDays} · Wallet {money(g.money)}
              {g.phase === 'selling' && ' · (the day will start again from opening time)'}
              {g.phase === 'over' && ' · finished!'}
            </div>
          </div>
          <button className="btn btn-big" onClick={() => onContinue(saved)}>Continue →</button>
        </div>
      )}
      <button className={`btn btn-big ${g ? 'btn-ghost' : ''}`} onClick={startNew}>
        {g ? 'Start a new game' : 'Start my stand →'}
      </button>
      {error && <div className="error">⚠️ {error} (Is the server running?)</div>}

      <div className="card how">
        <h2>How to play</h2>
        <ol>
          <li>📖 Read the Economics Card for the day.</li>
          <li>🛒 Buy boxes from the farmer and choose your opening price.</li>
          <li>⏱️ Open your stand! Customers walk up live. Change your price while you watch them decide.</li>
          <li>❓ Answer a quiz question for a bonus $5.</li>
        </ol>
      </div>

      {scores.length > 0 && (
        <div className="card">
          <h2>🏆 Top Bosses</h2>
          <ScoreTable scores={scores} />
        </div>
      )}
    </div>
  );
}

export function ScoreTable({ scores }) {
  return (
    <table className="scores">
      <thead>
        <tr><th>#</th><th>Name</th><th className="num">Money</th><th className="num">Quiz</th></tr>
      </thead>
      <tbody>
        {scores.map((s, i) => (
          <tr key={i}>
            <td>{i + 1}</td><td>{s.name}</td>
            <td className="num">{money(s.score)}</td><td className="num">{s.quizRight}/{s.quizTotal ?? s.days ?? 14}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
