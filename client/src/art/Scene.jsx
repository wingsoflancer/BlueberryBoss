import Person from './Person.jsx';

// The picture of the street: sky, weather, your stand, and the rival stand.
// Everything you buy shows up here (sign, helper, Fancy Stand upgrade).

const SKY = {
  sunny: ['#5fb8f5', '#c4ecff'],
  cloudy: ['#93aabb', '#d3dee5'],
  rainy: ['#55667a', '#97a5b2'],
};

function Cloud({ x, y, s = 1, dark }) {
  const fill = dark ? '#7d8a98' : '#ffffff';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill} opacity={dark ? 0.95 : 0.92}>
      <ellipse cx="0" cy="0" rx="42" ry="20" />
      <ellipse cx="-28" cy="8" rx="28" ry="15" />
      <ellipse cx="30" cy="8" rx="30" ry="16" />
      <ellipse cx="6" cy="-14" rx="26" ry="18" />
    </g>
  );
}

function Crate({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="6" width="24" height="12" rx="2" fill="#a0703c" stroke="#6e4a22" strokeWidth="1" />
      <circle cx="5" cy="6" r="3.2" fill="#4b3fa8" />
      <circle cx="12" cy="5" r="3.2" fill="#5b4fc0" />
      <circle cx="19" cy="6" r="3.2" fill="#4b3fa8" />
      <circle cx="8.5" cy="2.5" r="2.6" fill="#6a5fd0" />
      <circle cx="15.5" cy="2.5" r="2.6" fill="#4b3fa8" />
    </g>
  );
}

function Owner({ x, look, apron }) {
  // upper body peeking over the counter
  return (
    <svg x={x} y="140" width="46" height="92" viewBox="0 0 40 80">
      <Person look={look} apron={apron} />
    </svg>
  );
}

export default function Scene({
  weather = 'sunny', boxes = 0, price = null, sign = false, helper = false, fancy = false,
  rivalPrice = null, priceCap = null, clock = null, tips = null, children,
}) {
  const [top, bottom] = SKY[weather] || SKY.sunny;
  const shownCrates = Math.min(boxes, 12);

  return (
    <div className={`scene scene-${weather}`}>
      <svg viewBox="0 0 800 360" className="scene-svg" role="img"
        aria-label={`Your blueberry stand on a ${weather} day with ${boxes} boxes`}>
        <defs>
          <linearGradient id={`sky-${weather}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={top} />
            <stop offset="1" stopColor={bottom} />
          </linearGradient>
          <pattern id="awning" width="40" height="10" patternUnits="userSpaceOnUse">
            <rect width="20" height="10" fill="#4b3fa8" />
            <rect x="20" width="20" height="10" fill="#f4f1ff" />
          </pattern>
          <pattern id="awning-red" width="30" height="10" patternUnits="userSpaceOnUse">
            <rect width="15" height="10" fill="#d64545" />
            <rect x="15" width="15" height="10" fill="#fff4f0" />
          </pattern>
          <pattern id="rain" width="40" height="60" patternUnits="userSpaceOnUse">
            <line x1="10" y1="0" x2="4" y2="16" stroke="#dbe7f3" strokeWidth="2" strokeLinecap="round" />
            <line x1="30" y1="30" x2="24" y2="46" stroke="#dbe7f3" strokeWidth="2" strokeLinecap="round" />
          </pattern>
        </defs>

        {/* --- sky & weather --- */}
        <rect width="800" height="360" fill={`url(#sky-${weather})`} />
        {weather === 'sunny' && (
          <g transform="translate(95 70)">
            <g className="sun-rays">
              {Array.from({ length: 12 }, (_, i) => (
                <rect key={i} x="-3" y="-62" width="6" height="18" rx="3" fill="#ffd54a" transform={`rotate(${i * 30})`} />
              ))}
            </g>
            <circle r="36" fill="#ffd54a" />
            <circle r="28" fill="#ffe37a" />
          </g>
        )}
        {weather !== 'sunny' && (
          <g className="clouds-drift">
            <Cloud x={120} y={60} s={1.1} dark={weather === 'rainy'} />
            <Cloud x={420} y={45} s={0.9} dark={weather === 'rainy'} />
            <Cloud x={690} y={70} s={1.2} dark={weather === 'rainy'} />
          </g>
        )}
        {weather === 'sunny' && <Cloud x={560} y={60} s={0.7} />}

        {/* --- hills, grass, sidewalk --- */}
        <ellipse cx="160" cy="250" rx="300" ry="90" fill="#7cc07a" />
        <ellipse cx="650" cy="255" rx="320" ry="80" fill="#6ab268" />
        <rect y="240" width="800" height="40" fill="#5ea85c" />
        <rect y="278" width="800" height="82" fill="#d9d2c5" />
        <rect y="278" width="800" height="5" fill="#bdb4a5" />
        {Array.from({ length: 10 }, (_, i) => (
          <line key={i} x1={i * 85 + 40} y1="283" x2={i * 85 + 20} y2="360" stroke="#c8bfb0" strokeWidth="2" />
        ))}

        {/* --- rival stand --- */}
        {rivalPrice && (
          <g>
            <rect x="660" y="175" width="6" height="95" fill="#7a4b2a" />
            <rect x="770" y="175" width="6" height="95" fill="#7a4b2a" />
            <rect x="650" y="160" width="136" height="26" fill="url(#awning-red)" stroke="#a83232" strokeWidth="2" />
            <rect x="656" y="226" width="124" height="48" rx="3" fill="#b5652d" />
            <rect x="656" y="222" width="124" height="8" rx="2" fill="#8f4d20" />
            <text x="718" y="154" textAnchor="middle" className="scene-label">RIVAL</text>
            <rect x="680" y="236" width="76" height="28" rx="4" fill="#2b2b2b" />
            <text x="718" y="256" textAnchor="middle" className="scene-chalk">${rivalPrice.toFixed(2)}</text>
          </g>
        )}

        {/* --- your sign --- */}
        {sign && (
          <g transform="translate(190 210)">
            <path d="M8 70 L28 0 L48 70" stroke="#7a4b2a" strokeWidth="5" fill="none" />
            <rect x="-4" y="6" width="64" height="44" rx="5" fill="#fff6d6" stroke="#e0a400" strokeWidth="3" transform="rotate(-4 28 28)" />
            <text x="28" y="26" textAnchor="middle" className="scene-sign" transform="rotate(-4 28 28)">FRESH</text>
            <text x="28" y="42" textAnchor="middle" className="scene-sign" transform="rotate(-4 28 28)">BERRIES!</text>
          </g>
        )}

        {/* --- your stand --- */}
        <rect x="300" y="110" width="8" height="165" fill="#7a4b2a" />
        <rect x="492" y="110" width="8" height="165" fill="#7a4b2a" />
        <Owner x={helper ? 340 : 377} look={11} apron />
        {helper && <Owner x={414} look={344} apron />}
        <rect x="290" y="84" width="220" height="40" fill="url(#awning)" stroke="#372d85" strokeWidth="2" />
        <path d="M290 124 q11 14 22 0 q11 14 22 0 q11 14 22 0 q11 14 22 0 q11 14 22 0 q11 14 22 0 q11 14 22 0 q11 14 22 0 q11 14 22 0 q11 14 22 0" fill="#4b3fa8" />
        <rect x="330" y="60" width="140" height="28" rx="6" fill="#fff" stroke="#4b3fa8" strokeWidth="3" />
        <text x="400" y="80" textAnchor="middle" className="scene-title">BLUEBERRIES</text>
        {fancy && (
          <g>
            {Array.from({ length: 11 }, (_, i) => (
              <path key={i} d={`M${292 + i * 20} 136 l10 14 l10 -14z`} fill={['#ff7aa2', '#ffd54a', '#7ee0b5', '#8fb6ff'][i % 4]} />
            ))}
            <text x="474" y="56" className="scene-sparkle">✦</text>
            <text x="318" y="56" className="scene-sparkle">✦</text>
          </g>
        )}
        {/* counter */}
        <rect x="296" y="205" width="208" height="72" rx="4" fill="#c58a4c" />
        <rect x="296" y="200" width="208" height="10" rx="3" fill="#8f5a2a" />
        {[318, 358, 398, 438, 478].map((x) => <rect key={x} x={x} y="214" width="4" height="58" fill="#ad7740" />)}
        {/* crates of berries on the counter */}
        {Array.from({ length: shownCrates }, (_, i) => (
          <Crate key={i} x={304 + (i % 6) * 32} y={i < 6 ? 184 : 172} />
        ))}
        <rect x="350" y="230" width="100" height="30" rx="6" fill="#fff" opacity=".92" />
        <text x="400" y="251" textAnchor="middle" className="scene-count">{boxes} {boxes === 1 ? 'box' : 'boxes'}</text>
        {fancy && (
          <g>
            <rect x="282" y="256" width="22" height="20" rx="3" fill="#c0603a" />
            <circle cx="288" cy="252" r="6" fill="#ff7aa2" /><circle cx="298" cy="250" r="6" fill="#ffd54a" />
            <rect x="496" y="256" width="22" height="20" rx="3" fill="#c0603a" />
            <circle cx="502" cy="252" r="6" fill="#8fb6ff" /><circle cx="512" cy="250" r="6" fill="#ff7aa2" />
          </g>
        )}
        {/* tip jar */}
        {tips != null && (
          <g transform="translate(308 226)">
            <rect x="0" y="6" width="30" height="36" rx="7" fill="#dff3ff" opacity=".85" stroke="#7aa7c7" strokeWidth="2" />
            <rect x="3" y="0" width="24" height="8" rx="3" fill="#7aa7c7" />
            {tips > 0 && (
              <>
                <rect x="3" y={42 - Math.min(30, 6 + tips * 1.5)} width="24" height={Math.min(30, 6 + tips * 1.5) - 2} rx="4" fill="#6fbf73" />
                <circle cx="10" cy="36" r="4" fill="#ffd54a" stroke="#d4a017" />
                <circle cx="20" cy="33" r="4" fill="#ffd54a" stroke="#d4a017" />
              </>
            )}
            <text x="15" y="30" textAnchor="middle" className="scene-jar">TIPS</text>
          </g>
        )}

        {/* price board */}
        {price != null && (
          <g>
            <line x1="520" y1="160" x2="532" y2="176" stroke="#555" strokeWidth="2" />
            <line x1="590" y1="160" x2="578" y2="176" stroke="#555" strokeWidth="2" />
            <rect x="514" y="174" width="82" height="40" rx="5" fill="#2b2b2b" stroke="#8f5a2a" strokeWidth="4" />
            <text x="555" y="201" textAnchor="middle" className="scene-chalk scene-chalk-big">${Number(price).toFixed(2)}</text>
            {priceCap && <text x="555" y="230" textAnchor="middle" className="scene-small">max ${priceCap.toFixed(2)}</text>}
          </g>
        )}
        {clock && (
          <g>
            <rect x="12" y="12" width="104" height="34" rx="17" fill="#fff" opacity=".9" />
            <text x="64" y="35" textAnchor="middle" className="scene-clock">{clock}</text>
          </g>
        )}

        {weather === 'rainy' && <rect y="-60" width="800" height="420" fill="url(#rain)" className="rain" />}
      </svg>
      {/* customers walk on top of the picture */}
      <div className="scene-people">{children}</div>
    </div>
  );
}
