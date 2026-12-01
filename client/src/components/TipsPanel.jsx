import { useState } from 'react';
import { GUIDE, tipsForToday, resetSeen } from '../tips.js';

// The 💡 Tips help guide. Opens from the top bar.
export default function TipsPanel({ today, onClose }) {
  const [reset, setReset] = useState(false);

  return (
    <div className="popup-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="card popup tips-panel" role="dialog" aria-modal="true" aria-labelledby="tips-title">
        <div className="lesson-top">
          <h2 id="tips-title">💡 Tips</h2>
          <button className="btn btn-small btn-ghost" onClick={onClose} autoFocus>Close ✕</button>
        </div>

        {today && (
          <div className="tips-today">
            <h3>📅 For today (Day {today.day})</h3>
            <ul>{tipsForToday(today).map((t, i) => <li key={i}>{t}</li>)}</ul>
          </div>
        )}

        <div className="tips-grid">
          {GUIDE.map((section) => (
            <div className="tips-section" key={section.title}>
              <h3>{section.title}</h3>
              <ul>{section.tips.map((t, i) => <li key={i}>{t}</li>)}</ul>
            </div>
          ))}
        </div>

        <div className="tips-foot">
          <button className="btn btn-small btn-ghost" onClick={() => { resetSeen(); setReset(true); }} disabled={reset}>
            {reset ? '✓ Beginner tips will show again' : 'Show beginner pop-up tips again'}
          </button>
        </div>
      </div>
    </div>
  );
}
