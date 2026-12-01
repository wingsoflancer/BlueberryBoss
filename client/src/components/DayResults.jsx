import { useState } from 'react';
import { api, money } from '../api.js';
import { sfx } from '../sound.js';
import { CUSTOMER_TYPES } from '../../../shared/market.js';

export default function DayResults({ result: r, game, onNext, onUpdate, run }) {
  const [lesson] = useState(game.lesson);       // today's lesson (kept even after the day moves on)
  // questions already answered (if you're continuing a saved game halfway through the quiz)
  const [answeredBefore] = useState(() => (game.quizzes?.[game.day] || []).filter((a) => a !== null));
  const [q, setQ] = useState(answeredBefore.length); // which question we're on
  const [answer, setAnswer] = useState(null);   // what the server said about this question
  const [score, setScore] = useState(answeredBefore); // ✅/❌ for each question so far
  const [nextGame, setNextGame] = useState(null);
  const card = lesson.cards[q];
  const quiz = card.quiz;
  const lastQ = q === lesson.cards.length - 1;

  const pickAnswer = (i) =>
    run(async () => {
      const data = await api.quiz(game.id, q, i);
      (data.correct ? sfx.correct : sfx.wrong)();
      setAnswer({ ...data, picked: i });
      setScore((s) => [...s, data.correct]);
      if (data.done) setNextGame(data.game);
      else onUpdate(data.game);
    });

  function nextQuestion() {
    sfx.page();
    setAnswer(null);
    setQ(q + 1);
  }

  return (
    <div className="results">
      <div className="card">
        <h2>🏪 Day {r.day} Results</h2>
        {r.forecastWrong && (
          <p className="surprise">Surprise! The forecast said {r.forecast.emoji} but it was really {r.weather.emoji} {r.weather.label}.</p>
        )}
        <div className="result-grid">
          <Big label="Visitors" value={`${r.visitors} people`} />
          <Big label="😋 Boxes sold" value={r.sold} />
          {r.deals > 0 && <Big label="🤝 Deals made" value={r.deals} tone="good" />}
          {r.tipMoney > 0 && <Big label={`🫙 Tips from ${r.tippers} customer${r.tippers > 1 ? 's' : ''}`} value={money(r.tipMoney)} tone="good" />}
          {r.restocked > 0 && <Big label="🚚 Rush-delivered boxes" value={r.restocked} />}
          {r.pricey > 0 && <Big label="😬 Said too pricey (and waited)" value={`${r.pricey} people`} />}
          {r.waitedBuys > 0 && <Big label="⏳ Bought after waiting" value={`${r.waitedBuys} people`} tone="good" />}
          {r.wentHome > 0 && <Big label="😞 Waited all day, went home" value={`${r.wentHome} people`} tone="bad" />}
          {r.wentToRival > 0 && <Big label="🏪 Went to the rival" value={`${r.wentToRival} people`} />}
          <Big label="Money in" value={money(r.revenue)} />
          <Big label="Money out" value={money(r.moneyOut)} />
          <Big label="Profit" value={money(r.profit)} tone={r.profit >= 0 ? 'good' : 'bad'} />
          {r.missed > 0 && <Big label="😢 Found you sold out" value={`${r.missed} people`} />}
          {r.turnedAway > 0 && <Big label="😤 Left the long line" value={`${r.turnedAway} people`} tone="bad" />}
          {r.spoiled > 0 && <Big label="Spoiled boxes" value={r.spoiled} tone="bad" />}
          {r.interest > 0 && <Big label="Piggy bank interest" value={money(r.interest)} tone="good" />}
          {r.debtInterest > 0 && <Big label="Loan interest" value={money(r.debtInterest)} tone="bad" />}
        </div>

        {r.types && (
          <p className="type-row">
            <b>Today's customers:</b>{' '}
            {Object.entries(CUSTOMER_TYPES).filter(([k]) => r.types[k]).map(([k, t]) => (
              <span key={k} className="type-chip" title={`${t.name}: ${r.types[k].buyers} of ${r.types[k].visitors} bought`}>
                {t.icon} {t.name} {r.types[k].buyers}/{r.types[k].visitors}
              </span>
            ))}
            <span className="muted"> (bought / visited)</span>
          </p>
        )}
        <details className="breakdown">
          <summary>Where did my money go?</summary>
          <ul className="money-list">
            <li><span>Sold {r.sold} boxes (average {money(r.price)} each)</span><span>+{money(r.revenue)}</span></li>
            <li><span>Bought {r.bought} boxes{r.discount > 0 ? ` (${r.discount * 100}% off)` : ''}</span><span>−{money(r.berryCost)}</span></li>
            {r.deals > 0 && <li><span>…including {r.deals} deal{r.deals > 1 ? 's' : ''} 🤝 with leaving customers</span><span>{money(r.dealRevenue)}</span></li>}
            {r.tipMoney > 0 && <li><span>Tips from {r.tippers} happy customer{r.tippers > 1 ? 's' : ''} 🫙 (no tax on tips)</span><span>+{money(r.tipMoney)}</span></li>}
            {r.restocked > 0 && <li><span>Rush delivery: {r.restocked} more boxes 🚚</span><span>−{money(r.restockCost)}</span></li>}
            {r.signCost > 0 && <li><span>Sign</span><span>−{money(r.signCost)}</span></li>}
            {r.helperCost > 0 && <li><span>Helper</span><span>−{money(r.helperCost)}</span></li>}
            {r.fancyCost > 0 && <li><span>Fancy Stand upgrade</span><span>−{money(r.fancyCost)}</span></li>}
            {r.rent > 0 && <li><span>Rent (fixed cost)</span><span>−{money(r.rent)}</span></li>}
            {r.tax > 0 && <li><span>Taxes</span><span>−{money(r.tax)}</span></li>}
            <li className="total"><span>Profit</span><span>{money(r.profit)}</span></li>
          </ul>
          {r.debt > 0 && <p className="muted">You owe the bank {money(r.debt)}.</p>}
        </details>
        <ul className="tips">
          {r.tips.map((t, i) => <li key={i}>{t}</li>)}
        </ul>
      </div>

      <div className="card quiz">
        <div className="lesson-top">
          <h2>❓ Quiz: question {q + 1} of {lesson.cards.length}</h2>
          <div className="dots" aria-label={`${score.filter(Boolean).length} right so far`}>
            {lesson.cards.map((c, i) => (
              <span key={i} className={`dot ${score[i] === true ? 'dot-right' : ''} ${score[i] === false ? 'dot-wrong' : ''} ${i === q && score[i] === undefined ? 'dot-on' : ''}`} />
            ))}
          </div>
        </div>
        <p className="muted">About: {card.emoji} <b>{card.title}</b> · +{money(game.settings.quizBonus)} if right</p>
        <p className="quiz-q">{quiz.q}</p>
        <div className="choices">
          {quiz.choices.map((c, i) => {
            let cls = 'choice';
            if (answer) {
              if (c === answer.rightAnswer) cls += ' choice-right';
              else if (i === answer.picked) cls += ' choice-wrong';
            }
            return (
              <button key={i} className={cls} disabled={!!answer} onClick={() => pickAnswer(i)}>{c}</button>
            );
          })}
        </div>
        {answer && (
          <>
            <p className="quiz-feedback">
              {answer.correct ? `✅ Correct! You earned ${money(answer.bonus)}.` : `❌ Not quite. The answer was "${answer.rightAnswer}".`}
            </p>
            <p className="quiz-why">💡 {answer.why}</p>
            {lastQ ? (
              <button className="btn" onClick={() => onNext(nextGame)}>
                {nextGame.phase === 'over' ? 'See final score →' : `Start Day ${nextGame.day} →`}
              </button>
            ) : (
              <button className="btn" onClick={nextQuestion}>Next question →</button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function Big({ label, value, tone }) {
  return (
    <div className={`big ${tone ? `big-${tone}` : ''}`}>
      <div className="big-value">{value}</div>
      <div className="big-label">{label}</div>
    </div>
  );
}
