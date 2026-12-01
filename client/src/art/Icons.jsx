// Small pictures used around the game. Each one is a tiny SVG drawing.

function Icon({ children, size = 48, label }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className="icon" role={label ? 'img' : undefined}
      aria-label={label} aria-hidden={label ? undefined : 'true'}>
      {children}
    </svg>
  );
}

export const BerryBox = (p) => (
  <Icon {...p}>
    <rect x="6" y="22" width="36" height="20" rx="3" fill="#a0703c" stroke="#6e4a22" strokeWidth="2" />
    <line x1="6" y1="30" x2="42" y2="30" stroke="#6e4a22" strokeWidth="1.5" />
    {[[13, 20], [24, 18], [35, 20], [18, 13], [30, 13], [24, 9]].map(([x, y], i) => (
      <g key={i}><circle cx={x} cy={y} r="6" fill={i % 2 ? '#5b4fc0' : '#4b3fa8'} /><circle cx={x - 2} cy={y - 2} r="1.5" fill="#fff" opacity=".6" /></g>
    ))}
  </Icon>
);

export const Farmer = (p) => (
  <Icon {...p}>
    <circle cx="24" cy="22" r="11" fill="#e8b98f" />
    <ellipse cx="24" cy="12" rx="18" ry="4" fill="#d9a441" />
    <rect x="15" y="3" width="18" height="10" rx="4" fill="#e8bd5a" />
    <circle cx="20" cy="22" r="1.5" fill="#222" /><circle cx="28" cy="22" r="1.5" fill="#222" />
    <path d="M19 27 Q24 31 29 27" stroke="#222" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M8 48 Q10 34 24 34 Q38 34 40 48Z" fill="#3a6ea5" />
    <rect x="18" y="34" width="12" height="14" fill="#5a8fc7" />
  </Icon>
);

export const Sun = (p) => (
  <Icon {...p}>
    {Array.from({ length: 8 }, (_, i) => (
      <rect key={i} x="22.5" y="2" width="3" height="8" rx="1.5" fill="#f5b700" transform={`rotate(${i * 45} 24 24)`} />
    ))}
    <circle cx="24" cy="24" r="11" fill="#ffd54a" />
  </Icon>
);

export const CloudIcon = ({ dark, ...p }) => (
  <Icon {...p}>
    <g fill={dark ? '#7d8a98' : '#c9d6e0'}>
      <ellipse cx="24" cy="26" rx="16" ry="9" /><ellipse cx="14" cy="28" rx="9" ry="7" />
      <ellipse cx="34" cy="28" rx="10" ry="7" /><ellipse cx="26" cy="19" rx="10" ry="8" />
    </g>
  </Icon>
);

export const Rain = (p) => (
  <Icon {...p}>
    <g fill="#7d8a98"><ellipse cx="24" cy="18" rx="16" ry="9" /><ellipse cx="14" cy="20" rx="9" ry="7" /><ellipse cx="34" cy="20" rx="10" ry="7" /></g>
    {[14, 24, 34].map((x) => <line key={x} x1={x} y1="31" x2={x - 3} y2="41" stroke="#4d9de0" strokeWidth="3" strokeLinecap="round" />)}
  </Icon>
);

export function WeatherIcon({ kind, ...p }) {
  if (kind === 'sunny') return <Sun {...p} />;
  if (kind === 'rainy') return <Rain {...p} />;
  return <CloudIcon {...p} />;
}

export const RivalStand = (p) => (
  <Icon {...p}>
    <rect x="8" y="16" width="3" height="26" fill="#7a4b2a" /><rect x="37" y="16" width="3" height="26" fill="#7a4b2a" />
    <path d="M4 10h40v8H4z" fill="#d64545" />
    {[4, 14, 24, 34].map((x) => <rect key={x} x={x} y="10" width="5" height="8" fill="#fff4f0" />)}
    <rect x="6" y="28" width="36" height="14" rx="2" fill="#b5652d" />
  </Icon>
);

export const SignIcon = (p) => (
  <Icon {...p}>
    <path d="M14 46 L24 8 L34 46" stroke="#7a4b2a" strokeWidth="3" fill="none" />
    <rect x="6" y="10" width="36" height="22" rx="3" fill="#fff6d6" stroke="#e0a400" strokeWidth="2.5" />
    <text x="24" y="25" textAnchor="middle" fontSize="9" fontWeight="800" fill="#4b3fa8">SALE!</text>
  </Icon>
);

export const HelperIcon = (p) => (
  <Icon {...p}>
    <circle cx="16" cy="16" r="8" fill="#e8b98f" /><circle cx="33" cy="18" r="7" fill="#c98e62" />
    <path d="M3 46 Q4 28 16 28 Q28 28 29 46Z" fill="#3bb273" />
    <path d="M22 46 Q23 30 33 30 Q43 30 45 46Z" fill="#f2a541" />
    <rect x="11" y="32" width="10" height="12" rx="2" fill="#fff" />
  </Icon>
);

export const FancyIcon = (p) => (
  <Icon {...p}>
    <path d="M24 4 L28 18 L42 20 L31 29 L35 44 L24 35 L13 44 L17 29 L6 20 L20 18Z" fill="#ffd54a" stroke="#e0a400" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="40" cy="8" r="2.5" fill="#ff7aa2" /><circle cx="8" cy="40" r="2" fill="#8fb6ff" />
  </Icon>
);

export const Piggy = (p) => (
  <Icon {...p}>
    <ellipse cx="24" cy="28" rx="17" ry="13" fill="#f7a8c4" />
    <circle cx="38" cy="27" r="5" fill="#f48fb1" /><circle cx="37" cy="26" r="1" fill="#a0466a" /><circle cx="40" cy="26" r="1" fill="#a0466a" />
    <path d="M14 17 L17 9 L21 16Z" fill="#f48fb1" />
    <circle cx="31" cy="22" r="1.6" fill="#333" />
    <rect x="12" y="38" width="5" height="7" rx="2" fill="#f48fb1" /><rect x="28" y="38" width="5" height="7" rx="2" fill="#f48fb1" />
    <rect x="19" y="15" width="10" height="3" rx="1.5" fill="#a0466a" />
  </Icon>
);

export const BankIcon = (p) => (
  <Icon {...p}>
    <path d="M4 18 L24 6 L44 18Z" fill="#8fa3b8" />
    {[9, 17, 27, 35].map((x) => <rect key={x} x={x} y="20" width="4" height="18" fill="#b8c6d4" />)}
    <rect x="4" y="38" width="40" height="5" fill="#8fa3b8" />
    <text x="24" y="17" textAnchor="middle" fontSize="8" fontWeight="800" fill="#fff">$</text>
  </Icon>
);

export const RentIcon = (p) => (
  <Icon {...p}>
    <path d="M6 24 L24 8 L42 24Z" fill="#d64545" />
    <rect x="10" y="24" width="28" height="18" fill="#f2d7a0" />
    <rect x="20" y="30" width="8" height="12" fill="#8f5a2a" />
  </Icon>
);

export const TaxIcon = (p) => (
  <Icon {...p}>
    <path d="M4 16 L24 5 L44 16Z" fill="#7768ae" />
    {[8, 16, 28, 36].map((x) => <rect key={x} x={x} y="18" width="4" height="18" fill="#c9c2ea" />)}
    <rect x="4" y="36" width="40" height="6" fill="#7768ae" />
    <circle cx="24" cy="12" r="3" fill="#ffd54a" />
  </Icon>
);

export const StopIcon = (p) => (
  <Icon {...p}>
    <path d="M16 4h16l12 12v16L32 44H16L4 32V16Z" fill="#d64545" />
    <text x="24" y="29" textAnchor="middle" fontSize="11" fontWeight="900" fill="#fff">MAX</text>
  </Icon>
);

export const Festival = (p) => (
  <Icon {...p}>
    <path d="M4 8 Q24 20 44 8" stroke="#555" strokeWidth="1.5" fill="none" />
    {[8, 16, 24, 32, 40].map((x, i) => <path key={x} d={`M${x - 4} ${10 + (i % 2)} l4 10 l4 -10z`} fill={['#ff7aa2', '#ffd54a', '#7ee0b5', '#8fb6ff', '#c44d9e'][i]} />)}
    <circle cx="16" cy="34" r="7" fill="#4b3fa8" /><circle cx="32" cy="34" r="7" fill="#5b4fc0" /><circle cx="24" cy="30" r="7" fill="#6a5fd0" />
  </Icon>
);

export const Storm = (p) => (
  <Icon {...p}>
    <g fill="#5f6b78"><ellipse cx="24" cy="16" rx="16" ry="9" /><ellipse cx="14" cy="18" rx="9" ry="7" /><ellipse cx="34" cy="18" rx="10" ry="7" /></g>
    <path d="M26 24 L18 36 H25 L21 46 L32 32 H25 L29 24Z" fill="#ffd54a" />
  </Icon>
);
