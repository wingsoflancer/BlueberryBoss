import PrincipleCard, { CardDots } from './PrincipleCard.jsx';

// Before the day: just today's BIG idea. The other principles pop up during the day!
export default function LessonCard({ lesson, onDone }) {
  const card = lesson.cards[0];
  const more = lesson.cards.length - 1;

  return (
    <div className="card lesson">
      <div className="lesson-top">
        <span className="lesson-tag">Day {lesson.day} · Principle 1 of {lesson.cards.length}</span>
        <CardDots total={lesson.cards.length} current={0} />
      </div>
      <div className="lesson-badge">⭐ Today's big idea: you'll see it in the game!</div>

      <PrincipleCard card={card} />

      <div className="try-this">
        <b>Try this today:</b> {lesson.tryThis}
      </div>
      {more > 0 && (
        <p className="coming-up">
          📚 {more} more principle{more > 1 ? 's' : ''} will pop up <b>during the day</b> while your stand is open.
          The day pauses while you read!
        </p>
      )}
      <p className="muted center quiz-note">There's a quiz question about each principle after the day. Each right answer earns $5!</p>

      <div className="lesson-nav lesson-nav-end">
        <button className="btn" onClick={onDone}>Go to the shop →</button>
      </div>
    </div>
  );
}
