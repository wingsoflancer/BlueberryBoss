// One principle card: title, paragraphs, examples and key word.
// Used before the day (the big idea) and during the day (pop-up cards).
export default function PrincipleCard({ card }) {
  return (
    <>
      <div className="lesson-emoji">{card.emoji}</div>
      <h2>{card.title}</h2>
      <div className="lesson-body">
        {card.body.map((p, i) => <p key={i}>{p}</p>)}
      </div>
      <div className="lesson-boxes">
        <div className="lesson-box box-example">
          <div className="box-title">📌 At your stand</div>
          <p>{card.example}</p>
        </div>
        <div className="lesson-box box-real">
          <div className="box-title">🌍 In the real world</div>
          <p>{card.real}</p>
        </div>
      </div>
      <div className="key-word">
        <span className="key-icon">🔑</span>
        <span><b>{card.word[0]}</b>: {card.word[1]}</span>
      </div>
    </>
  );
}

export function CardDots({ total, current }) {
  return (
    <div className="dots" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`dot ${i === current ? 'dot-on' : ''} ${i < current ? 'dot-done' : ''}`} />
      ))}
    </div>
  );
}
