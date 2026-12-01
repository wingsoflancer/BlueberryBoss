import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Scene from '../art/Scene.jsx';
import Person from '../art/Person.jsx';
import {
  decide, applyEvent, newDayState, cashNow, dealOffer, rushPrice, wishOf,
  DAY_MS, WALK_MS, MIN_PRICE, MAX_EVENTS, MAX_RESTOCKS, CUSTOMER_TYPES,
} from '../../../shared/market.js';
import { sfx, startRain, stopRain } from '../sound.js';
import { playMusic } from '../music.js';
import { money } from '../api.js';
import PrincipleCard, { CardDots } from './PrincipleCard.jsx';
import { FIRST_TIME, hasSeen, markSeen } from '../tips.js';

// =============================================================
//  THE LIVE DAY
//  A "game loop" runs about 60 times a second. Each time it:
//   1. moves the clock forward (unless the day is paused)
//   2. lets new customers walk in
//   3. lets customers who reached the stand decide (using YOUR price right now)
//   4. removes customers who have walked away
//  Everything YOU do (price changes, deals, deliveries) goes in an
//  "event list" that the server replays at closing time.
// =============================================================

const LINGER_MS = 5000;   // 😬 and 🏪 customers wait this long (REAL time, any speed) so you can tap them
const PAUSE_MS = 1500;    // everyone else stands at the counter this long
const SAY_MS = 2000;      // how long a "speech bubble" shows when you tap someone
const EXIT_MS = 1500;     // how long walking away takes
const TOAST_MS = 8000;    // how long a first-time tip stays up
const DEAL_MS = 6000;     // how long a customer waits for your answer to their offer
const FLOAT_MS = 1100;

const FACE = { buy: '😋', pricey: '😬', rival: '🏪', line: '😤', soldout: '😢', deal: '🤝', late: '😋', gaveup: '😞' };

function clockText(now) {
  const minutes = 9 * 60 + Math.floor((now / DAY_MS) * 8 * 60);
  const h = Math.floor(minutes / 60);
  const m = Math.floor((minutes % 60) / 10) * 10;
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
}

function playSound(outcome) {
  if (outcome === 'buy') sfx.cash();
  else if (outcome === 'pricey' || outcome === 'rival') sfx.nope();
  else sfx.sad();
}

// 🏪 customers hang around a moment before walking to the rival (so you can tap them).
// 😬 customers don't leave at all: they go to the WAITING AREA until their wish comes true.
const lingers = (outcome) => outcome === 'rival';

// Spots in the waiting area (left side of the sidewalk, plus a few on the right).
// x = % from the left, y = % from the bottom.
const SLOTS = [];
for (let row = 0; row < 3; row++) {
  // stagger each row a little so the 💭 bubbles don't sit right on top of each other
  const shift = row % 2 ? 3 : 0;
  for (const x of [7, 13, 19, 25, 31]) SLOTS.push({ x: x + shift, y: 13 - row * 6 });
  for (const x of [69, 75]) SLOTS.push({ x: x + shift, y: 13 - row * 6 });
}
const UNWAIT_MS = 2200; // walking away from the waiting area

// A live hint that explains what's happening, using economics words.
function hintFor(st, live, boxesLeft, byId) {
  const recent = st.recent;
  const count = (k) => recent.filter((o) => o === k).length;
  if (st.manualPause) return 'The day is paused. Call the farmer for more boxes, change your price, then press ▶ Resume.';
  if (st.now < 2500) return 'Customers are on their way… watch their faces! Tap a 😬 or 🏪 customer to make them an offer.';
  if (boxesLeft === 0) return 'Sold out! Press ⏸ Pause to call the farmer for more boxes (rush delivery costs extra).';
  if (boxesLeft <= 3) return 'Only a few boxes left! Raise your price, or ⏸ Pause and call the farmer for more.';
  // people waiting for a lower price: suggest a price that would make some of their wishes come true
  const wishes = st.day.waiting.map((id) => wishOf(byId.get(id))).sort((a, b) => b - a);
  if (wishes.length >= 3) {
    const p = wishes[Math.ceil(wishes.length / 2) - 1];
    const k = wishes.filter((w) => w >= p).length;
    return `⏳ ${wishes.length} people are waiting for a lower price. Lower it to ${money(p)} and ${k} of them will buy, or tap one to make a deal.`;
  }
  if (wishes.length > 0 && st.day.tally.deals === 0) return 'Someone is waiting 💭 for a lower price. Tap them to hear their offer, or lower your price to their wish!';
  if (recent.length >= 6 && count('pricey') >= recent.length * 0.6) return 'Most people think it\'s too pricey 😬. Try lowering your price: that\'s the Law of Demand!';
  if (recent.length >= 6 && count('rival') >= recent.length * 0.4) return 'People are walking to the rival 🏪. Their price looks better than yours! Tap one to make a deal.';
  if (count('line') >= 3) return 'The line is too long 😤. A helper would let you serve more people.';
  if (recent.length >= 6 && count('buy') === recent.length) return 'Everyone is buying! You could probably charge a little more.';
  if (st.day.price < live.farmerPrice) return 'Careful: your price is lower than what the farmer charged. You lose money on each box!';
  return 'Change your price any time (buttons or ↑ ↓ keys). Press ⏸ Pause (or P) to restock.';
}

// What a customer says when you tap them (if they're not making you an offer).
const SAYS = {
  arriving: '💭 I hope the price is fair!',
  buy: '😋 Yum, thanks!',
  deal: '🤝 Nice doing business!',
  soldout: '😢 You ran out! Pause to restock?',
  line: '😤 This line is too long!',
  late: '😋 Worth the wait!',
  gaveup: '😞 Maybe tomorrow…',
  rival: '👋 Bye!',
};

// A button that reacts the moment you PRESS it (not when you let go), so it still works
// on a customer who is walking. Enter/Space still work for keyboard players.
function PressButton({ onPress, children, ...props }) {
  return (
    <button
      type="button"
      data-nosound
      {...props}
      onPointerDown={(e) => { e.preventDefault(); e.stopPropagation(); onPress(); }}
      onClick={(e) => { if (e.detail === 0) onPress(); }}
    >
      {children}
    </button>
  );
}

// One customer. Tap anyone! 😬 (waiting) and 🏪 customers will make you an offer.
//   state: 'arriving' → walking up · 'leaving' → walking away from the counter
//          'waiting'  → going to / standing in the waiting area
//          'unwaiting'→ walking home from the waiting area (bought, made a deal, or gave up)
const Customer = memo(function Customer({
  id, look, type, side, spot, lane, state, outcome, heading, walk, speed, rival, tappable, dealable, offer, say,
  wish, slotX, slotY, onTap, onAccept, onDecline,
}) {
  // "heading" is what they first decided, so their walk doesn't change if you make a deal
  const start = side === 'left' ? '-6%' : '106%';
  const end = heading === 'rival' && rival ? '90%' : start;
  const t = CUSTOMER_TYPES[type] || CUSTOMER_TYPES.regular;
  const inWaitArea = state === 'waiting' || state === 'unwaiting';
  const style = {
    '--start': start,
    '--spot': `${spot}%`,
    '--end': end,
    '--lane': `${lane}%`,
    '--slot': `${slotX ?? spot}%`,
    '--slot-lane': `${slotY ?? lane}%`,
    '--walk': `${walk}ms`,
    // 🏪 customers wait in REAL time (not sped up), everyone else moves at game speed
    '--pause': `${lingers(heading) ? LINGER_MS : PAUSE_MS / speed}ms`,
    '--exit': `${(EXIT_MS * t.walk) / speed}ms`,
    '--unwait': `${(UNWAIT_MS * t.walk) / speed}ms`,
    bottom: `${inWaitArea ? slotY : lane}%`,
    zIndex: offer != null ? 200 : dealable ? 150 : 100 - Math.round(inWaitArea ? slotY : lane),
  };
  const dealing = offer != null;
  let bubble = null;
  if (dealing) {
    bubble = (
      <div className="offer" role="group" aria-label="Customer's offer">
        <div className="offer-who">{t.icon} {t.name}</div>
        <div className="offer-text">I'd pay <b>{money(offer)}</b>{t.qty > 1 ? ` each for ${t.qty}` : ''}</div>
        <div className="offer-buttons">
          <PressButton className="offer-yes" onPress={() => onAccept(id)} aria-label={`Sell for ${money(offer)}`}>✓</PressButton>
          <PressButton className="offer-no" onPress={() => onDecline(id)} aria-label="Say no">✗</PressButton>
        </div>
      </div>
    );
  } else if (say) {
    bubble = <div className="bubble bubble-say">{say}</div>;
  } else if (state === 'waiting') {
    bubble = <div className="bubble bubble-wish">💭{money(wish)}</div>;
  } else if (outcome) {
    bubble = <div className={`bubble bubble-${outcome}`}>{FACE[outcome]}{dealable && <span className="bubble-tap">tap me!</span>}</div>;
  }
  const carrying = outcome === 'buy' || outcome === 'deal' || outcome === 'late';
  const person = <Person look={look} type={type} carrying={carrying} />;
  return (
    <div className={`cust ${state} ${dealing ? 'dealing' : ''} ${tappable ? 'tappable' : ''} ${dealable ? 'can-deal' : ''}`} style={style}>
      {bubble}
      {tappable ? (
        <PressButton className="cust-tap" onPress={() => onTap(id)}
          aria-label={dealable ? `Ask this ${t.name} what they would pay` : `Talk to this ${t.name}`}>
          {person}
        </PressButton>
      ) : person}
    </div>
  );
});

export default function LiveDay({ game, live, onDone, onWallet, frozen = false }) {
  const customers = live.customers;
  const cap = live.priceCap;
  const cards = game.lesson.cards;
  const ctx = useMemo(
    () => ({
      boxes: live.boxes, capacity: live.capacity, rivalPrice: live.rivalPrice, quality: live.quality,
      helper: live.helper, openingPrice: live.openingPrice, farmerPrice: live.farmerPrice, money: live.money,
      taxRate: live.taxRate, priceCap: live.priceCap,
      byId: new Map(live.customers.map((c) => [c.id, c])),
    }),
    [live]
  );
  // When the pop-up principle cards appear. With 3 cards: 1/3 and 2/3 through the day (11:40 am, 2:20 pm).
  const triggers = useMemo(() => cards.slice(1).map((_, k) => Math.round((DAY_MS * (k + 1)) / cards.length)), [cards]);

  const dayMusic = () => {
    if (live.weather.key === 'rainy') playMusic('rainy');
    else playMusic('market', game.today.festival ? 1.2 : 1);
  };

  // All the fast-changing game data lives in a ref, so the loop can change it without waiting for React.
  const s = useRef(null);
  if (!s.current) {
    s.current = {
      vis: 0, now: 0, spawnIdx: 0, idx: 0,
      day: newDayState(ctx), events: [], idxAtLastEvent: -1,
      speed: 1, sprites: [], floaters: [], floatKey: 0, recent: [], done: false, quiet: false,
      manualPause: false, showing: null, nextCard: 1, queue: [], dealing: null,
      frozen: false, toast: null, slotUsed: SLOTS.map(() => false),
    };
  }
  s.current.frozen = frozen; // the 💡 Tips guide is open: hold the day still
  const [, setFrame] = useState(0);
  const [finished, setFinished] = useState(false);
  const [sending, setSending] = useState(false);
  const [restockBoxes, setRestockBoxes] = useState(10);
  const [restockMsg, setRestockMsg] = useState('');
  const rerender = () => setFrame((f) => f + 1);
  const isPaused = () => s.current.manualPause || s.current.showing != null || s.current.frozen;

  // Show a first-time tip (only once ever, and one at a time).
  function coach(name) {
    const st = s.current;
    if (st.toast || hasSeen(name)) return;
    markSeen(name);
    st.toast = { name, text: FIRST_TIME[name], at: performance.now() };
  }

  function closeToast() {
    s.current.toast = null;
    rerender();
  }

  // ---------- the event list ----------
  // Every event happens at "just after now", so customers who already decided aren't affected.
  function pushEvent(ev) {
    const st = s.current;
    if (st.done || st.events.length >= MAX_EVENTS) return false;
    const full = { ...ev, t: Math.min(DAY_MS, Math.floor(st.now) + 1) };
    if (!applyEvent(full, st.day, ctx)) return false;
    st.events.push(full);
    // Did that make anyone's wish come true? (a lower price, or new boxes)
    for (const id of st.day.justServed) {
      const sprite = st.sprites.find((sp) => sp.id === id);
      const total = st.day.bought[id] * st.day.price;
      if (sprite) {
        unwait(sprite, 'late');
        addFloater(sprite, `+${money(total)}`);
      } else {
        addFloater(null, `+${money(total)}`, 15, 10); // someone at the back of the waiting area
      }
      const tip = st.day.tipped[id];
      if (tip) addFloater(sprite, `+${money(tip)} tip 🫙`, sprite ? undefined : 15, sprite ? undefined : 18);
    }
    if (st.day.justServed.length) {
      sfx.cash();
      coach('waited');
    }
    return true;
  }

  // Floating "+$9.00" text. Waiting customers float from their spot in the waiting area.
  function addFloater(sprite, text, x, y) {
    const st = s.current;
    const inWait = sprite && (sprite.state === 'waiting' || sprite.state === 'unwaiting');
    st.floaters.push({
      key: st.floatKey++,
      spot: x ?? (inWait ? sprite.slotX : sprite?.spot) ?? 50,
      lane: y ?? (inWait ? sprite.slotY : sprite?.lane) ?? 10,
      text, at: st.vis,
    });
  }

  // ---------- the waiting area ----------
  function toWaiting(sprite) {
    const st = s.current;
    const free = SLOTS.findIndex((_, i) => !st.slotUsed[i]);
    if (free < 0) return false; // waiting area is full: they wait out of sight
    st.slotUsed[free] = true;
    sprite.slot = free;
    sprite.slotX = SLOTS[free].x;
    sprite.slotY = SLOTS[free].y;
    sprite.state = 'waiting';
    return true;
  }

  // walk home from the waiting area: 'late' (bought), 'deal', or 'gaveup'
  function unwait(sprite, outcome) {
    const st = s.current;
    if (sprite.slot != null) st.slotUsed[sprite.slot] = false;
    sprite.state = 'unwaiting';
    sprite.outcome = outcome;
    sprite.unwaitAt = st.vis;
    sprite.speed = st.speed;
  }

  // ---------- deals with leaving customers ----------
  function endDeal(sprite) {
    const st = s.current;
    if (sprite.offer == null) return;
    sprite.offer = null;
    if (sprite.state === 'leaving') {
      sprite.dealTried = true; // 🏪 customers only give you one chance
      sprite.decidedAt += st.vis - sprite.dealAt; // they waited for you, so they leave a bit later
    }
    st.dealing = null;
  }

  const canOffer = (sp) =>
    sp.state === 'waiting' || (sp.state === 'leaving' && lingers(sp.outcome) && !sp.dealTried);

  // Tap a customer: 😬/🏪 customers make you an offer, everyone else says something.
  const onTap = useCallback((id) => {
    const st = s.current;
    if (st.done || isPaused()) return;
    const sprite = st.sprites.find((sp) => sp.id === id);
    if (!sprite || sprite.offer != null) return;
    if (canOffer(sprite)) {
      cancelDeal(); // only one offer at a time
      sprite.offer = dealOffer(ctx.byId.get(id), ctx);
      sprite.dealAt = st.vis;
      st.dealing = id;
      sfx.page();
    } else if (['buy', 'deal', 'late'].includes(sprite.outcome) && !st.day.thanked[id]) {
      // say thanks to a buyer: some of them leave a $1 tip
      const hadTip = st.day.tipped[id];
      if (pushEvent({ type: 'thank', id })) {
        if (!hadTip && st.day.tipped[id]) {
          sprite.say = '😊 Here\'s a tip for you!';
          addFloater(sprite, `+${money(st.day.tipped[id])} tip 🫙`);
          sfx.tip();
          coach('tip');
        } else {
          sprite.say = hadTip ? '😊 Already tipped you!' : '😊 You\'re welcome!';
          sfx.click();
        }
        sprite.sayAt = performance.now();
      }
    } else {
      const t = CUSTOMER_TYPES[sprite.type] || CUSTOMER_TYPES.regular;
      sprite.say = sprite.outcome ? SAYS[sprite.outcome] || '👋' : `${t.icon} ${t.says}`;
      sprite.sayAt = performance.now();
      sfx.click();
    }
    rerender();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctx]);

  const onAccept = useCallback((id) => {
    const st = s.current;
    const sprite = st.sprites.find((sp) => sp.id === id);
    if (!sprite || sprite.offer == null) return;
    const offer = sprite.offer;
    if (pushEvent({ type: 'deal', id })) {
      const total = (st.day.bought[id] || 1) * offer;
      addFloater(sprite, `+${money(total)}`);
      if (sprite.state === 'waiting') {
        endDeal(sprite);
        unwait(sprite, 'deal');
      } else {
        sprite.outcome = 'deal';
      }
      sfx.cash();
    } else {
      sfx.sad();
      addFloater(sprite, st.day.tally.sold >= st.day.boxes ? 'Sold out!' : 'Line full!');
    }
    endDeal(sprite);
    rerender();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctx]);

  const onDecline = useCallback((id) => {
    const sprite = s.current.sprites.find((sp) => sp.id === id);
    if (!sprite) return;
    sfx.nope();
    endDeal(sprite);
    rerender();
  }, []);

  function cancelDeal() {
    const st = s.current;
    if (st.dealing == null) return;
    const sprite = st.sprites.find((sp) => sp.id === st.dealing);
    if (sprite) endDeal(sprite);
    else st.dealing = null;
  }

  // ---------- pausing ----------
  function showCard(index) {
    const st = s.current;
    cancelDeal();
    st.showing = index;
    sfx.page();
    playMusic('calm');
  }

  function closeCard() {
    const st = s.current;
    if (st.queue.length) {
      showCard(st.queue.shift());
    } else {
      st.showing = null;
      if (!st.done && !st.manualPause) dayMusic();
    }
    rerender();
  }

  function togglePause() {
    const st = s.current;
    if (st.done || st.showing != null) return;
    cancelDeal();
    st.manualPause = !st.manualPause;
    setRestockMsg('');
    if (st.manualPause) {
      // start the order at 10 boxes, or fewer if you can't afford 10
      const affordable = Math.floor(cashNow(st.day, ctx) / rushPrice(ctx));
      setRestockBoxes(Math.max(1, Math.min(10, affordable)));
      sfx.page();
      playMusic('calm');
    } else {
      sfx.bell();
      dayMusic();
    }
    rerender();
  }

  function restock() {
    const n = Math.floor(restockBoxes);
    if (pushEvent({ type: 'restock', boxes: n })) {
      sfx.cash();
      setRestockMsg(`🚚 The farmer rushed over ${n} boxes!`);
    } else {
      sfx.wrong();
      setRestockMsg('You can\'t afford that many right now.');
    }
    rerender();
  }

  // ---------- the game loop ----------
  function advance() {
    const st = s.current;

    // Time for a pop-up principle card? Stop the clock exactly there.
    if (!st.quiet && st.nextCard < cards.length) {
      const at = triggers[st.nextCard - 1];
      if (st.vis >= at) {
        st.vis = at;
        showCard(st.nextCard);
        st.nextCard += 1;
      }
    }

    st.now = Math.min(st.vis, DAY_MS);

    // new customers start walking in
    // (slow walkers like grandparents set off earlier, so everyone arrives on time)
    const walkTime = (c) => WALK_MS * (CUSTOMER_TYPES[c.type]?.walk || 1);
    while (st.spawnIdx < customers.length && customers[st.spawnIdx].t - walkTime(customers[st.spawnIdx]) <= st.now) {
      const c = customers[st.spawnIdx++];
      if (st.quiet) continue;
      st.sprites.push({
        id: c.id, look: c.look, type: c.type || 'regular',
        side: c.look % 2 ? 'left' : 'right',
        spot: 37 + ((c.look * 7) % 26),
        lane: 1 + ((c.look * 13) % 12),
        walk: Math.max(80, (c.t - st.now) / st.speed),
        state: 'arriving', outcome: null, decidedAt: null, speed: st.speed, offer: null, dealTried: false,
        wish: wishOf(c),
      });
    }

    // customers at the counter decide, using your price RIGHT NOW
    while (st.idx < customers.length && customers[st.idx].t <= st.now) {
      const c = customers[st.idx++];
      const outcome = decide(c, st.day, ctx);
      st.recent.push(outcome);
      if (st.recent.length > 12) st.recent.shift();
      const sprite = st.sprites.find((sp) => sp.id === c.id);
      if (sprite) {
        sprite.outcome = outcome;
        sprite.heading = outcome;
        sprite.decidedAt = st.vis;
        sprite.speed = st.speed;
        sprite.state = 'leaving';
        // too pricey? go to the waiting area (or wait out of sight if it's full)
        if (outcome === 'pricey' && !toWaiting(sprite)) sprite.hidden = true;
        if (outcome === 'buy') addFloater(sprite, `+${money(st.day.bought[c.id] * st.day.price)}`);
        // a happy buyer who got a good deal may leave a tip on their own
        if (outcome === 'buy' && st.day.tipped[c.id]) {
          sprite.tipText = `+${money(st.day.tipped[c.id])} tip 🫙`;
          sprite.tipAt = st.vis + 500; // show it just after the sale
        }
      }
      if (!st.quiet) playSound(outcome);
    }

    // show tips a moment after the sale, so you can see both
    for (const sp of st.sprites) {
      if (sp.tipText && st.vis >= sp.tipAt) {
        addFloater(sp, sp.tipText);
        sp.tipText = null;
        sfx.tip();
        coach('tip');
      }
    }

    // first-time tips
    if (!st.quiet && !st.done) {
      if (st.now > 1500 && live.rivalPrice) coach('rival');
      if (st.now > 3500) coach('tap');
      if (st.day.tally.soldout > 0 && st.day.boxes - st.day.tally.sold === 0) coach('soldout');
      if (st.day.waiting.length > 0) coach('waiting');
      if (st.recent.length >= 6 && st.recent.filter((o) => o === 'pricey').length >= 4) coach('pricey');
      if (st.sprites.some((sp) => sp.type === 'chef' && sp.state === 'arriving')) coach('chef');
      if (st.now > 25000 && st.speed === 1) coach('speed');
    }
    if (st.toast && !st.frozen && performance.now() - st.toast.at > TOAST_MS) st.toast = null;

    // a customer waiting for your answer gives up after a while
    if (st.dealing != null) {
      const sprite = st.sprites.find((sp) => sp.id === st.dealing);
      if (!sprite) st.dealing = null;
      else if (st.vis - sprite.dealAt > DEAL_MS) endDeal(sprite);
    }

    // speech bubbles fade after a moment
    const nowReal = performance.now();
    for (const sp of st.sprites) if (sp.say && nowReal - sp.sayAt > SAY_MS) sp.say = null;

    // customers who walked away disappear
    // (😬/🏪 customers wait LINGER_MS of real time, which is LINGER_MS × speed of game time)
    st.sprites = st.sprites.filter((sp) => {
      if (sp.hidden) return false;
      if (sp.decidedAt == null || sp.offer != null || sp.state === 'waiting') return true;
      const walkMul = CUSTOMER_TYPES[sp.type]?.walk || 1;
      if (sp.state === 'unwaiting') return st.vis - sp.unwaitAt < UNWAIT_MS * walkMul + 300;
      const stay = (lingers(sp.heading) ? LINGER_MS * sp.speed : PAUSE_MS) + EXIT_MS * walkMul + 250;
      return st.vis - sp.decidedAt < stay;
    });
    st.floaters = st.floaters.filter((f) => st.vis - f.at < FLOAT_MS);

    if (st.now >= DAY_MS && st.idx >= customers.length && !st.done) {
      st.done = true;
      cancelDeal();
      // closing time: people still waiting go home sad
      for (const sp of st.sprites) if (sp.state === 'waiting') unwait(sp, 'gaveup');
      sfx.closing();
      stopRain();
      setFinished(true);
    }
  }

  useEffect(() => {
    if (!s.current.rang) {
      s.current.rang = true;
      sfx.bell();
    }
    if (live.weather.key === 'rainy' && !s.current.done) startRain();
    let raf;
    let last = performance.now();
    const step = (ts) => {
      const dt = Math.min(100, ts - last); // if the tab was hidden, don't jump ahead
      last = ts;
      if (!isPaused()) {
        s.current.vis += dt * s.current.speed;
        advance();
      } else if (s.current.done) {
        s.current.vis += dt;
        advance(); // let the last customers finish walking away
      }
      rerender();
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      stopRain();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function changePrice(target) {
    const st = s.current;
    if (st.done || st.showing != null) return;
    let p = Math.round(target * 100) / 100;
    p = Math.max(MIN_PRICE, Math.min(cap ?? 100, p));
    if (p === st.day.price) return;
    const up = p > st.day.price;
    if (pushEvent({ type: 'price', price: p })) (up ? sfx.priceUp : sfx.priceDown)();
    rerender();
  }

  // keys: ↑ ↓ change the price, P pauses
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowUp') { e.preventDefault(); changePrice(s.current.day.price + 0.5); }
      if (e.key === 'ArrowDown') { e.preventDefault(); changePrice(s.current.day.price - 0.5); }
      if (e.key === 'p' || e.key === 'P') togglePause();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function setSpeed(n) {
    s.current.speed = n;
    rerender();
  }

  function finishNow() {
    const st = s.current;
    if (isPaused()) return;
    cancelDeal();
    // cards you haven't seen yet will show before closing time
    for (let i = st.nextCard; i < cards.length; i++) st.queue.push(i);
    st.nextCard = cards.length;
    st.quiet = true;
    st.sprites = [];
    st.vis = Math.max(st.vis, DAY_MS);
    advance();
    if (st.queue.length) showCard(st.queue.shift());
    rerender();
  }

  async function seeResults() {
    setSending(true);
    try {
      await onDone(s.current.events);
    } finally {
      setSending(false);
    }
  }

  const st = s.current;
  const day = st.day;
  const t = day.tally;
  const boxesLeft = day.boxes - t.sold;
  const cash = cashNow(day, ctx);
  const progress = Math.min(1, st.now / DAY_MS);
  const surprise = live.forecastWrong && st.now < 6000 && !st.manualPause;
  const popup = st.showing != null ? cards[st.showing] : null;
  const paused = isPaused();
  const canInteract = !finished && !paused;

  // the wallet in the top bar follows along live
  useEffect(() => {
    onWallet?.(cash);
  }, [cash, onWallet]);

  const perBox = rushPrice(ctx);
  const restockCost = Math.round(Math.max(0, restockBoxes) * perBox * 100) / 100;
  const restockProblem =
    restockBoxes < 1 ? 'Pick at least 1 box.'
      : day.restocks >= MAX_RESTOCKS ? 'The farmer can\'t come again today.'
        : restockCost > cash + 0.001 ? `Not enough money (you have ${money(cash)}).` : '';

  return (
    <div className="live">
      {popup && (
        <div className="popup-backdrop">
          <div className="card lesson popup" role="dialog" aria-modal="true" aria-labelledby="popup-title" key={st.showing}>
            <div className="lesson-top">
              <span className="lesson-tag" id="popup-title">
                {st.done ? '🌇 Before closing' : `⏸️ ${clockText(st.now)} break`} · Principle {st.showing + 1} of {cards.length}
              </span>
              <CardDots total={cards.length} current={st.showing} />
            </div>
            <div className="lesson-badge">📚 A new principle! The day is paused while you read.</div>
            <PrincipleCard card={popup} />
            <div className="lesson-nav lesson-nav-end">
              <button className="btn btn-big" autoFocus onClick={closeCard}>
                {st.queue.length ? 'Next principle →' : st.done ? 'Close up the stand →' : st.manualPause ? 'Back to the pause menu' : 'Back to selling! 🏪'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className={`scene-wrap ${paused ? 'scene-paused' : ''}`}>
        <Scene
          weather={live.weather.key} boxes={boxesLeft} price={day.price}
          sign={live.sign} helper={live.helper} fancy={live.fancy}
          rivalPrice={live.rivalPrice} priceCap={cap} clock={clockText(st.now)} tips={t.tips}
        >
          {st.sprites.map((sp) => (
            <Customer key={sp.id} id={sp.id} look={sp.look} type={sp.type} side={sp.side} spot={sp.spot} lane={sp.lane}
              state={sp.state} outcome={sp.outcome} heading={sp.heading} walk={sp.walk} speed={sp.speed}
              rival={!!live.rivalPrice} tappable={canInteract}
              dealable={canInteract && canOffer(sp) && sp.offer == null}
              wish={sp.wish} slotX={sp.slotX} slotY={sp.slotY}
              offer={sp.offer} say={sp.say} onTap={onTap} onAccept={onAccept} onDecline={onDecline} />
          ))}
          {st.floaters.map((f) => (
            <div key={f.key} className="floater" style={{ left: `${f.spot}%`, bottom: `${f.lane + 22}%` }}>{f.text}</div>
          ))}
        </Scene>
        {surprise && (
          <div className="scene-banner">Surprise! The forecast said {live.forecast.emoji}, but it's {live.weather.emoji} {live.weather.label.toLowerCase()}!</div>
        )}
        {paused && !finished && <div className="scene-pause-badge">⏸️ Paused</div>}
        {st.toast && !popup && !frozen && (
          <div className="toast" role="status">
            <span>{st.toast.text}</span>
            <button className="btn btn-small" onClick={closeToast}>Got it</button>
          </div>
        )}
        {finished && !popup && (
          <div className="scene-overlay">
            <div className="overlay-card">
              <div className="overlay-emoji">🌇</div>
              <h2>Closing time!</h2>
              <p>You sold <b>{t.sold}</b> boxes and took in <b>{money(t.revenue)}</b>.</p>
              <button className="btn btn-big" onClick={seeResults} disabled={sending}>
                {sending ? 'Counting money…' : 'See how I did →'}
              </button>
            </div>
          </div>
        )}
        <div className="day-progress" aria-hidden="true"><div style={{ width: `${progress * 100}%` }} /></div>
      </div>

      {st.manualPause && !finished && (
        <div className="card pause-panel">
          <div className="pause-head">
            <h2>⏸️ Paused at {clockText(st.now)}</h2>
            <button className="btn" onClick={togglePause}>▶ Resume selling</button>
          </div>
          <div className="restock">
            <div className="restock-title">🚚 Call the farmer: rush delivery</div>
            <p className="muted">
              This morning boxes cost {money(live.farmerPrice)}. Rushing them here mid-day costs{' '}
              <b>{money(perBox)}</b> each (+{Math.round((live.rushFee - 1) * 100)}% rush fee). Getting things fast costs extra!
            </p>
            <div className="row row-wrap">
              <button type="button" className="btn btn-small btn-ghost" onClick={() => setRestockBoxes(Math.max(1, restockBoxes - 5))}>−5</button>
              <input type="number" min="1" max="200" value={restockBoxes} className="num-input" aria-label="Boxes to order"
                onChange={(e) => setRestockBoxes(Math.max(0, Math.min(200, Math.floor(Number(e.target.value) || 0))))} />
              <button type="button" className="btn btn-small btn-ghost" onClick={() => setRestockBoxes(Math.min(200, restockBoxes + 5))}>+5</button>
              <button type="button" className="btn btn-small btn-ghost"
                onClick={() => setRestockBoxes(Math.max(1, Math.min(200, Math.floor(cash / perBox))))}>Max</button>
              <button type="button" className="btn" disabled={!!restockProblem} onClick={restock}>
                Buy {restockBoxes} for {money(restockCost)}
              </button>
            </div>
            <p className={restockProblem ? 'bad-text' : 'muted'}>
              {restockProblem || `Wallet right now: ${money(cash)} · Boxes on the counter: ${boxesLeft}`}
            </p>
            {restockMsg && <p className="restock-msg">{restockMsg}</p>}
          </div>
        </div>
      )}

      <div className="card live-panel">
        <div className="price-control" data-nosound>
          <span className="price-label">Your price</span>
          <button className="pbtn" data-nosound disabled={finished || !!popup} onClick={() => changePrice(day.price - 1)}>−$1</button>
          <button className="pbtn" data-nosound disabled={finished || !!popup} onClick={() => changePrice(day.price - 0.5)}>−50¢</button>
          <div className="price-big">{money(day.price)}</div>
          <button className="pbtn" data-nosound disabled={finished || !!popup} onClick={() => changePrice(day.price + 0.5)}>+50¢</button>
          <button className="pbtn" data-nosound disabled={finished || !!popup} onClick={() => changePrice(day.price + 1)}>+$1</button>
        </div>
        {cap && <p className="muted center">The town's price limit today is {money(cap)}.</p>}

        <div className="live-stats">
          <LiveStat face="😋" label="Bought" value={t.sold} />
          <LiveStat face="💵" label="Money in" value={money(t.revenue)} />
          <LiveStat face="📦" label="Boxes left" value={boxesLeft} warn={boxesLeft <= 3} />
          <LiveStat face="🤝" label="Deals" value={t.deals} />
          <LiveStat face="🫙" label="Tips" value={money(t.tips)} />
          <LiveStat face="⏳" label="Waiting" value={day.waiting.length} />
          {live.rivalPrice && <LiveStat face="🏪" label="Went to rival" value={t.rival} />}
          <LiveStat face="😢" label="Sold out" value={t.soldout} />
          {live.capacity && <LiveStat face="😤" label="Long line" value={t.line} />}
        </div>

        <p className="live-hint">💡 {finished ? 'The day is over!' : hintFor(st, live, boxesLeft, ctx.byId)}</p>

        <div className="live-controls">
          <button className={`btn btn-small ${st.manualPause ? '' : 'btn-ghost'}`} onClick={togglePause} disabled={finished || !!popup}>
            {st.manualPause ? '▶ Resume' : '⏸ Pause & restock'}
          </button>
          <span className="muted">Speed:</span>
          {[1, 2, 4].map((n) => (
            <button key={n} className={`btn btn-small ${st.speed === n ? '' : 'btn-ghost'}`} onClick={() => setSpeed(n)} disabled={finished || paused}>
              {n}×
            </button>
          ))}
          <button className="btn btn-small btn-ghost" onClick={finishNow} disabled={finished || paused}>⏩ Finish the day</button>
        </div>
      </div>
    </div>
  );
}

function LiveStat({ face, label, value, warn }) {
  return (
    <div className={`live-stat ${warn ? 'live-stat-warn' : ''}`}>
      <span className="live-face">{face}</span>
      <span className="live-value">{value}</span>
      <span className="live-label">{label}</span>
    </div>
  );
}
