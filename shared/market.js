// =============================================================
//  HOW THE LIVE DAY WORKS (customers, waiting, deals, deliveries, tips)
//  This file is used by BOTH the server and the browser, so they
//  always agree on what happens.
// =============================================================

export const DAY_MS = 60000;      // one day lasts 60 seconds (at 1× speed)
export const WALK_MS = 1400;      // time for a customer to walk up to the stand
export const MIN_PRICE = 0.5;
export const RIVAL_EXTRA = 1.3;   // extra people around when a rival is open (they shop around!)
export const RUSH_FEE = 1.25;     // mid-day delivery costs 25% more per box
export const MAX_EVENTS = 800;
export const MAX_RESTOCKS = 20;
export const THANK_CHANCE = 0.5;  // about half of buyers tip when you thank them
export const THANK_TIP = 1;       // ...and they leave $1

// ---------- CUSTOMER TYPES ----------
//  weight   – how common they are (out of 100)
//  wMul     – their budget compared to a normal shopper
//  qty      – how many boxes they buy
//  tipBonus – how much more (or less) likely they are to tip
//  walk     – how slowly they walk (2 = twice as slow)
export const CUSTOMER_TYPES = {
  regular: { name: 'Shopper', icon: '🙂', weight: 36, wMul: 1.0, qty: 1, tipBonus: 0, walk: 1,
    says: 'Just picking up some berries!' },
  kid: { name: 'Kid', icon: '🧒', weight: 12, wMul: 0.6, qty: 1, tipBonus: -0.15, walk: 0.9,
    says: 'I\'ve only got my pocket money!' },
  grandma: { name: 'Grandparent', icon: '👵', weight: 10, wMul: 1.1, qty: 1, tipBonus: 0.3, walk: 1.6,
    says: 'Berries remind me of my garden!' },
  tourist: { name: 'Tourist', icon: '📸', weight: 10, wMul: 1.4, qty: 1, tipBonus: 0.15, walk: 1,
    says: 'Ooh, local berries! I\'m on holiday!' },
  chef: { name: 'Chef', icon: '👨‍🍳', weight: 6, wMul: 1.15, qty: 3, tipBonus: 0, walk: 1,
    says: 'I need 3 boxes for my pies!' },
  bargain: { name: 'Bargain Hunter', icon: '🔍', weight: 14, wMul: 0.7, qty: 1, tipBonus: -0.1, walk: 1,
    says: 'I always wait for a good price.' },
  fan: { name: 'Berry Fan', icon: '💜', weight: 12, wMul: 1.3, qty: 1, tipBonus: 0.1, walk: 1,
    says: 'Blueberries are my FAVORITE!' },
};

export function pickType(roll) {
  // roll is a number from 0 to 1
  let acc = 0;
  for (const [key, t] of Object.entries(CUSTOMER_TYPES)) {
    acc += t.weight / 100;
    if (roll < acc) return key;
  }
  return 'regular';
}

const typeOf = (c) => CUSTOMER_TYPES[c.type] || CUSTOMER_TYPES.regular;
const qtyOf = (c) => c.qty || typeOf(c).qty || 1;
const round2 = (n) => Math.round(n * 100) / 100;

// How much does the rival's price pull people away? (1 = not at all)
export function rivalEffect(price, rivalPrice, quality = 1) {
  if (!rivalPrice) return 1;
  const gap = price / quality - rivalPrice;
  return gap > 0 ? Math.max(0.25, 1 - gap * 0.15) : 1 + Math.min(0.3, -gap * 0.05);
}

export function newTally() {
  return {
    sold: 0, revenue: 0, served: 0, buyers: 0,
    pricey: 0,      // people who said "too pricey" (and went to the waiting area)
    waitedBuys: 0,  // waiting people who bought later when the price dropped
    rival: 0, soldout: 0, line: 0, deals: 0, dealRevenue: 0,
    tips: 0, tippers: 0, thanks: 0,
  };
}

// ---------- TIPS ----------
// Each customer has a secret "generosity" number g (0–1). Smaller g = more generous.
// A buyer who got a GOOD DEAL (the most they'd pay is well above your price) may leave a tip.
// That gap between what they'd pay and what they paid is called CONSUMER SURPLUS.
export function tipChance(ctx, customer) {
  const base = 0.2 + (ctx.helper ? 0.1 : 0) + (ctx.quality > 1 ? 0.1 : 0); // good service = more tips
  return base + (customer ? typeOf(customer).tipBonus : 0);
}

export function tipFor(customer, price, ctx) {
  const surplus = customer.w - price;
  if (surplus < 1.5 || !(customer.g < tipChance(ctx, customer))) return 0;
  return Math.min(3, Math.max(0.5, Math.floor(surplus * 0.25 * 2) / 2));
}

function addTip(st, id, amount) {
  st.tally.tips = round2(st.tally.tips + amount);
  st.tally.tippers += 1;
  st.tipped[id] = amount;
}

// ctx = { customers/byId, boxes, capacity, rivalPrice, quality, helper, openingPrice, farmerPrice, money, taxRate, priceCap }
export function newDayState(ctx) {
  return {
    price: ctx.openingPrice,
    boxes: ctx.boxes,          // boxes available today (goes up when you restock)
    restocked: 0,
    restockCost: 0,
    restocks: 0,
    tally: newTally(),
    outcomes: {},              // customer id -> what they did
    waiting: [],               // ids of people waiting for a lower price, in the order they arrived
    justServed: [],            // waiting people who bought because of the LAST event (for animations)
    bought: {},                // customer id -> how many boxes they got
    tipped: {},                // customer id -> tip they left
    thanked: {},               // customer id -> true once you've thanked them
  };
}

// Money in your wallet right now:
// what you had after shopping + sales − tax on sales + tips − deliveries.
export function cashNow(st, ctx) {
  const tax = round2(st.tally.revenue * (ctx.taxRate || 0));
  return round2(ctx.money + st.tally.revenue - tax + st.tally.tips - st.restockCost);
}

export function rushPrice(ctx) {
  return round2(ctx.farmerPrice * RUSH_FEE);
}

// A waiting customer's wish: the most they'd pay, rounded down to 50¢.
export function wishOf(customer) {
  return Math.max(MIN_PRICE, Math.floor(customer.w * 2) / 2);
}

// The most a customer who said no would pay you (rounded down to 50¢).
export function dealOffer(customer, ctx) {
  let offer = Math.min(customer.w, ctx.rivalPrice || Infinity);
  if (ctx.priceCap) offer = Math.min(offer, ctx.priceCap);
  return Math.max(MIN_PRICE, Math.floor(offer * 2) / 2);
}

export function canDeal(customer, st) {
  const o = st.outcomes[customer.id];
  return o === 'pricey' || o === 'rival';
}

export function boxesLeft(st) {
  return st.boxes - st.tally.sold;
}

// Sell up to `want` boxes at `price`. Returns how many were sold.
function sell(st, customer, price, want) {
  const n = Math.min(want, boxesLeft(st));
  const t = st.tally;
  t.served += 1;
  t.buyers += 1;
  t.sold += n;
  t.revenue = round2(t.revenue + n * price);
  st.bought[customer.id] = n;
  return n;
}

function removeWaiting(st, id) {
  const i = st.waiting.indexOf(id);
  if (i >= 0) st.waiting.splice(i, 1);
}

// ONE customer reaches the stand and decides, using YOUR price right now.
// Returns 'buy' | 'pricey' (goes to the waiting area) | 'rival' | 'line' | 'soldout'
export function decide(customer, st, ctx) {
  const t = st.tally;
  const price = st.price;
  let outcome;
  if (customer.w < price) {
    outcome = 'pricey';
    st.waiting.push(customer.id);
  } else if (ctx.rivalPrice && customer.r >= rivalEffect(price, ctx.rivalPrice, ctx.quality) / RIVAL_EXTRA) {
    outcome = 'rival';
  } else if (t.served >= (ctx.capacity ?? Infinity)) {
    outcome = 'line';
  } else if (boxesLeft(st) <= 0) {
    outcome = 'soldout';
    t.served += 1;
  } else {
    outcome = 'buy';
    sell(st, customer, price, qtyOf(customer));
    const tip = tipFor(customer, price, ctx);
    if (tip > 0) addTip(st, customer.id, tip);
  }
  if (outcome !== 'buy') t[outcome] += 1;
  st.outcomes[customer.id] = outcome;
  return outcome;
}

// People in the waiting area whose wish has come true buy now (first come, first served).
export function serveWaiting(st, ctx) {
  for (const id of [...st.waiting]) {
    const c = ctx.byId.get(id);
    if (c.w < st.price) continue;                               // still too pricey for them
    if (st.tally.served >= (ctx.capacity ?? Infinity)) break;   // nobody free to serve them
    if (boxesLeft(st) <= 0) break;                              // no boxes yet: keep waiting
    sell(st, c, st.price, qtyOf(c));
    removeWaiting(st, id);
    st.outcomes[id] = 'late';
    st.tally.waitedBuys += 1;
    st.justServed.push(id);
    const tip = tipFor(c, st.price, ctx);
    if (tip > 0) addTip(st, id, tip);
  }
}

// Apply one thing the player did. Returns true if it worked.
//   { type: 'price', price }      change your price (waiting people might buy!)
//   { type: 'deal', id }          sell to a customer who said no, at their offer
//   { type: 'restock', boxes }    rush delivery from the farmer (waiting people might buy!)
//   { type: 'thank', id }         say thanks to a buyer (some tip $1)
export function applyEvent(ev, st, ctx) {
  st.justServed = [];
  if (ev.type === 'price') {
    st.price = ev.price;
    serveWaiting(st, ctx);
    return true;
  }
  if (ev.type === 'restock') {
    const boxes = Math.floor(ev.boxes);
    if (!(boxes >= 1 && boxes <= 200) || st.restocks >= MAX_RESTOCKS) return false;
    const cost = round2(boxes * rushPrice(ctx));
    if (cost > cashNow(st, ctx) + 0.001) return false;
    st.boxes += boxes;
    st.restocked += boxes;
    st.restocks += 1;
    st.restockCost = round2(st.restockCost + cost);
    serveWaiting(st, ctx);
    return true;
  }
  if (ev.type === 'deal') {
    const customer = ctx.byId?.get(ev.id);
    if (!customer || !canDeal(customer, st)) return false;
    if (st.tally.served >= (ctx.capacity ?? Infinity) || boxesLeft(st) <= 0) return false;
    const was = st.outcomes[customer.id];
    const offer = dealOffer(customer, ctx);
    const n = sell(st, customer, offer, qtyOf(customer));
    removeWaiting(st, customer.id);
    st.tally[was] -= 1;
    st.tally.deals += 1;
    st.tally.dealRevenue = round2(st.tally.dealRevenue + n * offer);
    st.outcomes[customer.id] = 'deal';
    return true;
  }
  if (ev.type === 'thank') {
    const customer = ctx.byId?.get(ev.id);
    if (!customer || st.thanked[customer.id]) return false;
    const o = st.outcomes[customer.id];
    if (o !== 'buy' && o !== 'deal' && o !== 'late') return false;
    st.thanked[customer.id] = true;
    st.tally.thanks += 1;
    if (!st.tipped[customer.id] && customer.g < THANK_CHANCE) addTip(st, customer.id, THANK_TIP);
    return true;
  }
  return false;
}

// Replay a whole day (the server does this to check the result).
// An event at time T happens AFTER every customer who arrived before T.
export function simulateDay(customers, events, ctx) {
  const full = { ...ctx, byId: new Map(customers.map((c) => [c.id, c])) };
  const st = newDayState(full);
  let rejected = 0;
  let e = 0;
  for (const c of customers) {
    while (e < events.length && events[e].t <= c.t) if (!applyEvent(events[e++], st, full)) rejected++;
    decide(c, st, full);
  }
  while (e < events.length) if (!applyEvent(events[e++], st, full)) rejected++;
  return { st, rejected };
}
