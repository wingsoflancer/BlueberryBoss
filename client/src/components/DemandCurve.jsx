import { useState } from 'react';
import { money } from '../api.js';

// The market reporter's chart: how many people want berries at each price.
// Dashed line = the price you picked. Hover to see exact numbers.
export default function DemandCurve({ curve, price, boxes, weather }) {
  const [hover, setHover] = useState(null);

  const W = 640, H = 220, pad = { l: 44, r: 16, t: 16, b: 34 };
  const maxP = curve[curve.length - 1].price;
  const maxPeople = Math.max(...curve.map((c) => c.people), boxes, 10) * 1.1;
  const x = (p) => pad.l + ((p - 1) / (maxP - 1)) * (W - pad.l - pad.r);
  const y = (n) => H - pad.b - (n / maxPeople) * (H - pad.t - pad.b);
  const line = curve.map((c, i) => `${i ? 'L' : 'M'}${x(c.price)},${y(c.people)}`).join(' ');
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * maxPeople);
  const xTicks = curve.filter((c) => c.price === 1 || c.price % 5 === 0);

  // what the chart predicts for YOUR price
  const near = curve.reduce((a, c) => (Math.abs(c.price - price) < Math.abs(a.price - price) ? c : a));
  const shown = hover ?? near;
  const sells = Math.min(shown.people, boxes);

  return (
    <div className="card chart">
      <h2>📊 Demand Curve <span className="muted">(people who want berries at each price, {weather.emoji} {weather.label.toLowerCase()}, no sign)</span></h2>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Demand curve: fewer people want berries as the price goes up"
        onMouseLeave={() => setHover(null)}>
        {yTicks.map((t, i) => (
          <g key={i}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} className="grid" />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" className="axis">{Math.round(t)}</text>
          </g>
        ))}
        {xTicks.map((c) => (
          <text key={c.price} x={x(c.price)} y={H - 14} textAnchor="middle" className="axis">${c.price}</text>
        ))}
        <text x={W - pad.r} y={H - 1} textAnchor="end" className="axis">price →</text>

        {/* how many boxes you'll have */}
        <line x1={pad.l} x2={W - pad.r} y1={y(boxes)} y2={y(boxes)} className="supply-line" />
        <text x={W - pad.r} y={y(boxes) - 6} textAnchor="end" className="label">your boxes: {boxes}</text>

        {/* your price */}
        {price <= maxP && <line x1={x(price)} x2={x(price)} y1={pad.t} y2={H - pad.b} className="crosshair" />}

        <path d={line} className="line" />
        {curve.map((c) => (
          <g key={c.price}>
            <circle cx={x(c.price)} cy={y(c.people)} r={shown.price === c.price ? 6 : 3} className="dot" />
            <circle cx={x(c.price)} cy={y(c.people)} r="14" fill="transparent" onMouseEnter={() => setHover(c)} />
          </g>
        ))}
      </svg>
      <div className="tooltip">
        At <b>{money(shown.price)}</b> about <b>{shown.people} people</b> want berries.
        With {boxes} boxes you'd sell about <b>{sells}</b> and take in about <b>{money(sells * shown.price)}</b>.
      </div>
    </div>
  );
}
