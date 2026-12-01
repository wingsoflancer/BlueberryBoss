import { useState } from 'react';
import { money } from '../api.js';

// A simple line chart of how much money you have (wallet + piggy bank) each day.
// We draw it ourselves with SVG — no chart library needed!
export default function PriceChart({ history, startMoney, totalDays = 21 }) {
  const [hover, setHover] = useState(null);

  const points = [{ day: 0, value: startMoney }, ...history.map((h) => ({ day: h.day, value: h.netWorth, profit: h.profit }))];
  const W = 640, H = 220, pad = { l: 52, r: 16, t: 16, b: 32 };
  const maxDay = Math.max(totalDays, points.length - 1);
  const dayTicks = [];
  for (let d = 0; d <= maxDay; d += 7) dayTicks.push(d);
  const maxVal = Math.max(...points.map((p) => p.value), startMoney) * 1.1;
  const minVal = Math.min(0, ...points.map((p) => p.value));

  const x = (d) => pad.l + (d / maxDay) * (W - pad.l - pad.r);
  const y = (v) => H - pad.b - ((v - minVal) / (maxVal - minVal)) * (H - pad.t - pad.b);
  const line = points.map((p, i) => `${i ? 'L' : 'M'}${x(p.day)},${y(p.value)}`).join(' ');
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => minVal + t * (maxVal - minVal));
  const lastP = points[points.length - 1];

  return (
    <div className="card chart">
      <h2>📈 My money over time <span className="muted">(wallet + piggy bank − debt)</span></h2>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Line chart of your total money each day"
        onMouseLeave={() => setHover(null)}>
        {ticks.map((t, i) => (
          <g key={i}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} className="grid" />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" className="axis">${Math.round(t)}</text>
          </g>
        ))}
        {dayTicks.map((d) => (
          <text key={d} x={x(d)} y={H - 10} textAnchor="middle" className="axis">Day {d}</text>
        ))}
        <path d={line} className="line" />
        {hover && <line x1={x(hover.day)} x2={x(hover.day)} y1={pad.t} y2={H - pad.b} className="crosshair" />}
        {points.map((p) => (
          <g key={p.day}>
            <circle cx={x(p.day)} cy={y(p.value)} r={hover?.day === p.day ? 6 : 4} className="dot" />
            {/* big invisible circle = easy to hover */}
            <circle cx={x(p.day)} cy={y(p.value)} r="16" fill="transparent" onMouseEnter={() => setHover(p)} />
          </g>
        ))}
        <text x={x(lastP.day) + (lastP.day > maxDay - 2 ? -8 : 8)} y={y(lastP.value) - 10}
          textAnchor={lastP.day > maxDay - 2 ? 'end' : 'start'} className="label">{money(lastP.value)}</text>
      </svg>
      {hover && (
        <div className="tooltip">
          <b>Day {hover.day}</b> · Total money {money(hover.value)}
          {hover.profit !== undefined && <> · Profit that day {money(hover.profit)}</>}
        </div>
      )}
    </div>
  );
}
