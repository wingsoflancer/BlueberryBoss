// A customer drawn with SVG shapes. "look" is a number that picks their skin, hair and
// shirt, so every customer looks a bit different. "type" adds things that show what
// kind of customer they are (a chef's hat, a tourist's camera, a grandparent's cane…).

const SKIN = ['#f6d3b3', '#e8b98f', '#c98e62', '#a0673f', '#6e4428'];
const HAIR = ['#2b1d14', '#5a3b22', '#c98a3c', '#1c1c1c', '#8a5a2b', '#d9c27a'];
const SHIRT = ['#e4572e', '#2e86ab', '#f2a541', '#3bb273', '#c44d9e', '#7768ae', '#e15554', '#4d9de0'];
const PANTS = ['#34495e', '#2c3e50', '#5d4037', '#455a64'];

export default function Person({ look = 0, type = 'regular', carrying = false, kid, apron = false }) {
  const isKid = kid ?? type === 'kid';
  const skin = SKIN[look % SKIN.length];
  let hair = HAIR[Math.floor(look / 5) % HAIR.length];
  let shirt = SHIRT[Math.floor(look / 7) % SHIRT.length];
  const pants = PANTS[Math.floor(look / 3) % PANTS.length];
  let hat = type === 'regular' && look % 6 === 0;
  const longHair = look % 4 === 1;
  if (type === 'grandma') hair = '#d8d8d8';
  if (type === 'chef') shirt = '#f4f4f4';
  if (type === 'fan') shirt = '#6a4fc9';
  if (type === 'tourist') shirt = '#ff8fb1';
  if (type === 'bargain') hat = false;
  const s = isKid ? 0.78 : 1;

  return (
    <svg viewBox="0 -14 40 94" className="person" aria-hidden="true">
      <g transform={`translate(${20 - 20 * s} ${80 - 80 * s}) scale(${s})`}>
        {/* grandparent's walking stick */}
        {type === 'grandma' && <line x1="35" y1="44" x2="38" y2="78" stroke="#7a4b2a" strokeWidth="2.5" strokeLinecap="round" />}
        {/* legs */}
        <rect x="13" y="52" width="6" height="24" rx="3" fill={pants} />
        <rect x="21" y="52" width="6" height="24" rx="3" fill={pants} />
        <ellipse cx="16" cy="77" rx="5" ry="2.5" fill="#222" />
        <ellipse cx="24" cy="77" rx="5" ry="2.5" fill="#222" />
        {/* body */}
        <rect x="10" y="28" width="20" height="28" rx="7" fill={shirt} />
        {apron && <rect x="13" y="34" width="14" height="20" rx="3" fill="#fff" opacity=".9" />}
        {type === 'chef' && (
          <>
            <circle cx="17" cy="36" r="1.2" fill="#999" /><circle cx="17" cy="42" r="1.2" fill="#999" />
            <circle cx="23" cy="36" r="1.2" fill="#999" /><circle cx="23" cy="42" r="1.2" fill="#999" />
          </>
        )}
        {type === 'fan' && <path d="M20 45 l-4 -4 a2.6 2.6 0 0 1 4 -3 a2.6 2.6 0 0 1 4 3z" fill="#ffd1f0" />}
        {type === 'tourist' && !carrying && (
          <>
            <line x1="13" y1="29" x2="20" y2="38" stroke="#222" strokeWidth="1" />
            <line x1="27" y1="29" x2="20" y2="38" stroke="#222" strokeWidth="1" />
            <rect x="15" y="37" width="10" height="7" rx="1.5" fill="#333" />
            <circle cx="20" cy="40.5" r="2.2" fill="#8fd3ff" />
          </>
        )}
        {/* arms */}
        {carrying ? (
          <>
            <rect x="6" y="32" width="6" height="14" rx="3" fill={shirt} />
            <rect x="28" y="32" width="6" height="14" rx="3" fill={shirt} />
            {/* the box of berries they bought! */}
            <rect x="8" y="40" width="24" height="12" rx="2" fill="#a0703c" />
            <circle cx="13" cy="40" r="3" fill="#4b3fa8" />
            <circle cx="19" cy="39" r="3" fill="#5b4fc0" />
            <circle cx="25" cy="40" r="3" fill="#4b3fa8" />
            <circle cx="16" cy="37.5" r="2.5" fill="#6a5fd0" />
            <circle cx="22" cy="37.5" r="2.5" fill="#4b3fa8" />
          </>
        ) : (
          <>
            <rect x="5" y="30" width="6" height="22" rx="3" fill={shirt} />
            <rect x="29" y="30" width="6" height="22" rx="3" fill={shirt} />
            <circle cx="8" cy="52" r="3" fill={skin} />
            <circle cx="32" cy="52" r="3" fill={skin} />
            {/* bargain hunter's magnifying glass */}
            {type === 'bargain' && (
              <g>
                <line x1="33" y1="50" x2="37" y2="44" stroke="#5d4037" strokeWidth="2" />
                <circle cx="38.5" cy="41" r="3.5" fill="#cfefff" stroke="#555" strokeWidth="1.3" />
              </g>
            )}
          </>
        )}
        {/* head */}
        {longHair && type !== 'chef' && <rect x="9" y="8" width="22" height="22" rx="8" fill={hair} />}
        <circle cx="20" cy="16" r="10" fill={skin} />
        <path d="M10 15 Q11 4 20 5 Q29 4 30 15 Q26 9 20 10 Q14 9 10 15Z" fill={hair} />
        <circle cx="16.5" cy="17" r="1.4" fill="#222" />
        <circle cx="23.5" cy="17" r="1.4" fill="#222" />
        <path d="M16.5 21 Q20 24 23.5 21" stroke="#222" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        {/* grandparent's glasses */}
        {type === 'grandma' && (
          <g fill="none" stroke="#444" strokeWidth="1">
            <circle cx="16.5" cy="17" r="2.8" /><circle cx="23.5" cy="17" r="2.8" />
            <line x1="19.3" y1="17" x2="20.7" y2="17" />
          </g>
        )}
        {hat && (
          <>
            <rect x="9" y="5" width="22" height="4" rx="2" fill="#2e86ab" />
            <rect x="12" y="0" width="16" height="7" rx="3" fill="#2e86ab" />
          </>
        )}
        {/* chef's tall white hat */}
        {type === 'chef' && (
          <g fill="#fff" stroke="#ddd" strokeWidth=".8">
            <rect x="12" y="1" width="16" height="7" rx="1" />
            <circle cx="14" cy="-2" r="4.5" /><circle cx="20" cy="-5" r="5" /><circle cx="26" cy="-2" r="4.5" />
          </g>
        )}
        {/* tourist's sun hat */}
        {type === 'tourist' && (
          <g>
            <ellipse cx="20" cy="7" rx="15" ry="3" fill="#f2d16b" />
            <rect x="13" y="0" width="14" height="7" rx="4" fill="#f2d16b" />
            <rect x="13" y="4.5" width="14" height="2" fill="#e4572e" />
          </g>
        )}
        {/* bargain hunter's cap */}
        {type === 'bargain' && (
          <g>
            <path d="M10 9 Q20 -1 30 9Z" fill="#3bb273" />
            <rect x="24" y="7" width="10" height="2.5" rx="1.2" fill="#2a8a57" />
          </g>
        )}
      </g>
    </svg>
  );
}
