// =============================================================
//  THE GAME RULES  (the "kitchen" where all the math happens)
//  Try changing the numbers in SETTINGS to make the game easier
//  or harder!
// =============================================================
import {
  DAY_MS, MIN_PRICE, RIVAL_EXTRA, MAX_EVENTS, RUSH_FEE, CUSTOMER_TYPES,
  simulateDay, rivalEffect, rushPrice, pickType,
} from '../shared/market.js';

export const SETTINGS = {
  totalDays: 21,
  startMoney: 100,
  baseCustomers: 30,     // people who want berries on a normal day at a fair price
  farmerPrice: 4,        // what the farmer charges per box at the start
  fairPrice: 8,          // at this price, demand is "normal"
  maxPrice: 20,          // at this price, nobody buys at all
  signCost: 15,
  signBoost: 1.4,        // a sign brings 40% more people
  spoilAfterDays: 2,     // boxes this old get thrown away
  interestRate: 0.05,    // piggy bank grows 5% a day
  inflationRate: 0.05,   // prices grow 5% a day (from day 12)
  rent: 10,              // fixed cost every day (from day 14)
  taxRate: 0.1,          // 10% of sales (from day 15)
  loanRate: 0.03,        // debt grows 3% a day (from day 16)
  maxDebt: 300,
  soloCapacity: 40,      // people you can serve alone (from day 17)
  helperCapacity: 100,   // people you can serve with a helper
  helperCost: 20,
  fancyCost: 40,         // one-time Fancy Stand upgrade (from day 18)
  fancyBoost: 1.3,       // customers will pay 30% more
  ceilingFactor: 1.1,    // price ceiling = fair price × this (day 19)
  quizBonus: 5,
  dayMs: DAY_MS,
};

// Which day each new feature turns on (matches the lessons!)
export const UNLOCK = {
  weather: 4,
  spoilage: 5,
  sign: 6,
  rival: 7,
  storm: 8,
  bank: 10,
  bulk: 11,
  inflation: 12,
  risk: 13,
  rent: 14,
  tax: 15,
  loan: 16,
  helper: 17,
  fancy: 18,
  ceiling: 19,
  demandCurve: 20,
  festival: 21,
};

const WEATHER = {
  sunny: { key: 'sunny', emoji: '☀️', label: 'Hot & sunny', boost: 1.5 },
  cloudy: { key: 'cloudy', emoji: '⛅', label: 'Cloudy', boost: 1.0 },
  rainy: { key: 'rainy', emoji: '🌧️', label: 'Rainy', boost: 0.5 },
};

// ----- little helpers -----
const round2 = (n) => Math.round(n * 100) / 100;
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const between = (lo, hi) => lo + Math.random() * (hi - lo);
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

function inflationFactor(day) {
  const daysOfInflation = Math.max(0, day - UNLOCK.inflation + 1);
  return Math.pow(1 + SETTINGS.inflationRate, daysOfInflation);
}

const qualityOf = (game) => (game?.fancy ? SETTINGS.fancyBoost : 1);

// The range of "the most I'd pay" numbers customers have today.
function willingnessRange(today, quality) {
  const hi = SETTINGS.maxPrice * today.inflation * quality;
  const fair = SETTINGS.fairPrice * today.inflation * quality;
  return { lo: hi - 2 * (hi - fair), hi };
}

// The average number of people who'd buy at a price (for the Demand Curve chart).
function expectedDemand(today, { price, weatherBoost, sign, quality }) {
  const { lo, hi } = willingnessRange(today, quality);
  const priceEffect = clamp((hi - price) / (hi - lo), 0, 1) * 2;
  const crowd = SETTINGS.baseCustomers * (today.festival ? 3 : 1);
  return crowd * weatherBoost * priceEffect * (sign ? SETTINGS.signBoost : 1) * rivalEffect(price, today.rivalPrice, quality);
}

// Build the "news" for a new day: weather forecast, farmer price, rival price.
function makeToday(day, game) {
  const inflation = inflationFactor(day);

  let forecast = 'cloudy';
  if (day >= UNLOCK.weather) forecast = pick(['sunny', 'sunny', 'cloudy', 'cloudy', 'rainy']);
  if (day === UNLOCK.festival) forecast = 'sunny';

  let farmerPrice = SETTINGS.farmerPrice * inflation;
  if (day === UNLOCK.storm) farmerPrice *= 1.75;

  let rivalPrice = null;
  if (day >= UNLOCK.rival) rivalPrice = round2(between(7, 11) * inflation);

  const quality = qualityOf(game);
  const today = {
    day,
    inflation,
    forecast,
    weather: WEATHER[forecast],
    farmerPrice: round2(farmerPrice),
    rivalPrice,
    fairPrice: round2(SETTINGS.fairPrice * inflation * quality),
    maxPrice: round2(SETTINGS.maxPrice * inflation * quality),
    priceCap: day === UNLOCK.ceiling ? round2(SETTINGS.fairPrice * inflation * SETTINGS.ceilingFactor) : null,
    festival: day === UNLOCK.festival,
    risky: day >= UNLOCK.risk,
    features: Object.fromEntries(Object.entries(UNLOCK).map(([k, d]) => [k, day >= d])),
    demandCurve: null,
  };

  // Day 20+: the market reporter's chart of people vs. price
  if (day >= UNLOCK.demandCurve) {
    today.demandCurve = [];
    for (let p = 1; p <= Math.ceil(today.maxPrice); p++) {
      const people = expectedDemand(today, { price: p, weatherBoost: today.weather.boost, sign: false, quality });
      today.demandCurve.push({ price: p, people: Math.round(people) });
    }
  }
  return today;
}

// How much do boxes cost after the bulk discount?
export function boxCost(today, boxes) {
  let discount = 0;
  if (today.day >= UNLOCK.bulk) {
    if (boxes >= 40) discount = 0.3;
    else if (boxes >= 20) discount = 0.2;
  }
  return { total: round2(boxes * today.farmerPrice * (1 - discount)), discount };
}

export function newGame() {
  const game = {
    day: 1,
    money: SETTINGS.startMoney,
    bank: 0,
    debt: 0,
    fancy: false,
    inventory: [],          // list of { boxes, age }
    history: [],            // one entry per finished day
    quizzes: {},            // day -> true/false
    phase: 'playing',       // 'playing' | 'selling' | 'quiz' | 'over'
    live: null,             // today's customers while the stand is open
  };
  game.today = makeToday(1, game);
  return game;
}

export function boxesOnHand(game) {
  return game.inventory.reduce((sum, b) => sum + b.boxes, 0);
}

function checkPrice(today, price) {
  if (!Number.isFinite(price) || price < MIN_PRICE || price > 100) throw new Error(`Pick a price between $${MIN_PRICE.toFixed(2)} and $100.`);
  if (today.priceCap && price > today.priceCap + 0.001) throw new Error(`The town says your price can't be more than $${today.priceCap.toFixed(2)} today.`);
}

// ------------------------------------------------------------------
//  OPEN THE STAND
//  choices = { buy, price, sign, bankMove, loanMove, helper, fancy }
//  bankMove: positive = put money in the piggy bank, negative = take out
//  loanMove: positive = borrow, negative = pay back
//  We pay for everything, check the REAL weather, and make today's customers.
// ------------------------------------------------------------------
export function startDay(game, choices) {
  if (game.phase !== 'playing') throw new Error('You can\'t open the stand right now.');
  const today = game.today;
  const f = today.features;

  const buy = Math.floor(Number(choices.buy) || 0);
  const price = round2(Number(choices.price));
  const sign = Boolean(choices.sign) && f.sign;
  const helper = Boolean(choices.helper) && f.helper;
  const buyFancy = Boolean(choices.fancy) && f.fancy && !game.fancy;
  const bankMove = f.bank ? round2(Number(choices.bankMove) || 0) : 0;
  const loanMove = f.loan ? round2(Number(choices.loanMove) || 0) : 0;

  // ---- check the choices make sense ----
  if (buy < 0 || buy > 500) throw new Error('You can buy between 0 and 500 boxes.');
  checkPrice(today, price);
  if (bankMove < 0 && -bankMove > game.bank) throw new Error('You don\'t have that much in the Piggy Bank.');
  if (loanMove > 0 && game.debt + loanMove > SETTINGS.maxDebt + 0.001) throw new Error(`The bank only lends up to $${SETTINGS.maxDebt} in total.`);
  if (loanMove < 0 && -loanMove > game.debt + 0.001) throw new Error('You can\'t pay back more than you owe.');

  const cost = boxCost(today, buy);
  const signCost = sign ? SETTINGS.signCost : 0;
  const helperCost = helper ? SETTINGS.helperCost : 0;
  const fancyCost = buyFancy ? SETTINGS.fancyCost : 0;
  const rent = f.rent ? SETTINGS.rent : 0;
  const spending = cost.total + signCost + helperCost + fancyCost + rent;
  const walletAfter = game.money - bankMove + loanMove - spending;
  if (walletAfter < -0.001) throw new Error('You don\'t have enough money for that!');

  // ---- 1. Move money around and pay for everything ----
  game.bank = round2(game.bank + bankMove);
  game.debt = round2(game.debt + loanMove);
  game.money = round2(walletAfter);
  if (buyFancy) game.fancy = true;
  if (buy > 0) game.inventory.push({ boxes: buy, age: 0 });

  // ---- 2. What is the weather REALLY like? (From the Risk day, forecasts can be wrong.) ----
  let actual = today.forecast;
  let forecastWrong = false;
  if (today.risky && Math.random() < 0.35) {
    actual = pick(Object.keys(WEATHER).filter((w) => w !== today.forecast));
    forecastWrong = true;
  }
  const weather = WEATHER[actual];

  // ---- 3. Make today's customers. Each one has a secret "most I'd pay" number (w). ----
  //  Spreading w evenly between lo and hi makes the Law of Demand happen by itself:
  //  the higher your price, the fewer people have a w that's bigger than it.
  const quality = qualityOf(game);
  const { lo, hi } = willingnessRange(today, quality);
  const lowest = Math.max(lo, MIN_PRICE);          // skip people who'd never buy at any allowed price
  const crowd = SETTINGS.baseCustomers * (today.festival ? 3 : 1);
  const luck = between(0.85, 1.15);
  const count = Math.round(
    crowd * 2 * weather.boost * (sign ? SETTINGS.signBoost : 1) * luck *
    (today.rivalPrice ? RIVAL_EXTRA : 1) * ((hi - lowest) / (hi - lo))
  );
  const customers = [];
  for (let i = 0; i < count; i++) {
    // what kind of customer? (kids have less money, chefs buy 3 boxes, ...)
    const type = pickType(Math.random());
    const t = CUSTOMER_TYPES[type];
    customers.push({
      id: i,
      type,
      qty: t.qty,
      t: Math.floor(between(300, DAY_MS - 1200)),       // when they reach the stand
      w: round2(between(lowest, hi) * t.wMul),          // the most they'd pay
      r: Math.round(Math.random() * 1000) / 1000,       // for the rival choice
      g: Math.round(Math.random() * 1000) / 1000,       // how generous (smaller = more likely to tip)
      look: Math.floor(Math.random() * 1000),           // what they look like
    });
  }
  customers.sort((a, b) => a.t - b.t);

  const capacity = f.helper ? (helper ? SETTINGS.helperCapacity : SETTINGS.soloCapacity) : null;
  game.live = {
    customers, weather, forecastWrong, sign, helper, capacity, quality, openingPrice: price, bought: buy,
    moneyAfterShopping: game.money,
    boxes: boxesOnHand(game),
    costs: { cost, signCost, helperCost, fancyCost, rent },
  };
  game.phase = 'selling';
  game.live.public = liveView(game);
  return game.live.public;
}

// What the browser needs to play the live day (also used to resume a saved game mid-day).
export function liveView(game) {
  const live = game.live;
  const today = game.today;
  const f = today.features;
  if (!live) return null;
  return {
    dayMs: DAY_MS,
    customers: live.customers,
    weather: live.weather,
    forecast: today.weather,
    forecastWrong: live.forecastWrong,
    sign: live.sign,
    helper: live.helper,
    fancy: game.fancy,
    capacity: live.capacity,
    quality: live.quality,
    boxes: live.boxes,
    rivalPrice: today.rivalPrice,
    priceCap: today.priceCap,
    openingPrice: live.openingPrice,
    farmerPrice: today.farmerPrice,
    rushPrice: rushPrice({ farmerPrice: today.farmerPrice }),
    rushFee: RUSH_FEE,
    money: live.moneyAfterShopping,        // wallet after shopping
    taxRate: f.tax ? SETTINGS.taxRate : 0,
  };
}

// Everything the shared rules need to replay the day.
function dayContext(game) {
  const live = game.live;
  const today = game.today;
  return {
    boxes: live.boxes,
    capacity: live.capacity,
    rivalPrice: today.rivalPrice,
    quality: live.quality,
    helper: live.helper,
    openingPrice: live.openingPrice,
    farmerPrice: today.farmerPrice,
    money: live.moneyAfterShopping,
    taxRate: today.features.tax ? SETTINGS.taxRate : 0,
    priceCap: today.priceCap,
  };
}

// ------------------------------------------------------------------
//  CLOSE THE STAND
//  events = everything you did during the day, in time order:
//    { t, type: 'price', price }   { t, type: 'deal', id }   { t, type: 'restock', boxes }
//  The server replays the day with the same rules to get the real result.
// ------------------------------------------------------------------
export function endDay(game, events) {
  if (game.phase !== 'selling') throw new Error('The stand isn\'t open.');
  const today = game.today;
  const live = game.live;
  const f = today.features;

  // ---- check the event list ----
  if (!Array.isArray(events) || events.length > MAX_EVENTS) throw new Error('Something was wrong with your day.');
  const clean = events.map((e) => {
    const t = Math.floor(Number(e.t));
    if (!Number.isFinite(t) || t < 0 || t > DAY_MS) throw new Error('Something happened at a strange time.');
    if (e.type === 'price') {
      const price = round2(Number(e.price));
      checkPrice(today, price);
      return { t, type: 'price', price };
    }
    if (e.type === 'deal') return { t, type: 'deal', id: Math.floor(Number(e.id)) };
    if (e.type === 'thank') return { t, type: 'thank', id: Math.floor(Number(e.id)) };
    if (e.type === 'restock') return { t, type: 'restock', boxes: Math.floor(Number(e.boxes)) };
    throw new Error('Unknown event.');
  });
  clean.forEach((e, i) => {
    if (i > 0 && e.t < clean[i - 1].t) throw new Error('Events are out of order.');
  });

  // ---- replay the day ----
  const { st, rejected } = simulateDay(live.customers, clean, dayContext(game));
  const tally = st.tally;
  const { cost, signCost, helperCost, fancyCost, rent } = live.costs;
  const sold = tally.sold;
  const revenue = round2(tally.revenue);
  const tax = f.tax ? round2(revenue * SETTINGS.taxRate) : 0;
  const restockCost = st.restockCost;
  const tips = tally.tips;  // tips aren't sales, so no sales tax on them
  game.money = round2(game.money + revenue - tax + tips - restockCost);
  if (st.restocked > 0) game.inventory.push({ boxes: st.restocked, age: 0 });

  // sell the oldest boxes first
  let toRemove = sold;
  for (const batch of game.inventory) {
    const take = Math.min(batch.boxes, toRemove);
    batch.boxes -= take;
    toRemove -= take;
  }
  game.inventory = game.inventory.filter((b) => b.boxes > 0);

  // ---- Night time: berries get older. Old ones spoil. ----
  let spoiled = 0;
  game.inventory.forEach((b) => (b.age += 1));
  if (f.spoilage) {
    spoiled = game.inventory.filter((b) => b.age >= SETTINGS.spoilAfterDays).reduce((s, b) => s + b.boxes, 0);
    game.inventory = game.inventory.filter((b) => b.age < SETTINGS.spoilAfterDays);
  }

  // ---- Interest: piggy bank grows (good!), debt grows (bad!) ----
  const interest = round2(game.bank * SETTINGS.interestRate);
  game.bank = round2(game.bank + interest);
  const debtInterest = round2(game.debt * SETTINGS.loanRate);
  game.debt = round2(game.debt + debtInterest);

  const moneyOut = round2(cost.total + signCost + helperCost + fancyCost + rent + tax + restockCost);
  const profit = round2(revenue + tips - moneyOut);
  const avgPrice = sold ? round2(revenue / sold) : st.price;
  const wanted = sold + tally.soldout + tally.line;

  // who came today, by customer type
  const types = {};
  for (const c of live.customers) {
    const k = c.type || 'regular';
    types[k] ??= { visitors: 0, buyers: 0 };
    types[k].visitors += 1;
    if (st.bought[c.id]) types[k].buyers += 1;
  }

  const result = {
    day: today.day,
    forecast: today.weather,
    weather: live.weather,
    forecastWrong: live.forecastWrong,
    bought: live.bought,
    discount: cost.discount,
    berryCost: cost.total,
    signCost,
    helperCost,
    fancyCost,
    rent,
    tax,
    moneyOut,
    price: avgPrice,
    priceChanges: clean.filter((e) => e.type === 'price').length,
    deals: tally.deals,
    dealRevenue: tally.dealRevenue,
    restocked: st.restocked,
    restockCost,
    tipMoney: tips,
    tippers: tally.tippers,
    thanks: tally.thanks,
    rejected,
    rivalPrice: today.rivalPrice,
    visitors: live.customers.length,
    wanted,
    capacity: live.capacity,
    turnedAway: tally.line,
    pricey: tally.pricey,
    waitedBuys: tally.waitedBuys,
    wentHome: st.waiting.length,
    buyers: tally.buyers,
    types,
    wentToRival: tally.rival,
    sold,
    missed: tally.soldout,
    leftover: boxesOnHand(game),
    spoiled,
    revenue,
    profit,
    interest,
    debtInterest,
    money: game.money,
    bank: game.bank,
    debt: game.debt,
    netWorth: finalScore(game),
  };
  result.tips = makeTips(result, today);
  game.history.push(result);
  game.live = null;
  game.phase = 'quiz';
  return result;
}

// Friendly hints that explain WHY things happened.
function makeTips(r, today) {
  const tips = [];
  if (r.profit > 0) tips.push(`You made a profit of $${r.profit.toFixed(2)}. Nice work!`);
  else if (r.profit < 0) tips.push(`You lost $${(-r.profit).toFixed(2)} today. Spending was more than selling.`);
  if (r.missed > 0) tips.push(`${r.missed} people wanted berries but you were sold out. More supply = more sales!`);
  if (r.turnedAway > 0) tips.push(`${r.turnedAway} people got tired of waiting in line and left. A helper could serve them!`);
  if (r.pricey > 5) tips.push(`${r.pricey} people thought your price was too high and waited for a lower one. That's demand at work!`);
  if (r.waitedBuys > 0) tips.push(`⏳ ${r.waitedBuys} waiting customer${r.waitedBuys > 1 ? 's' : ''} bought after you lowered your price. Starting high and lowering later is called price skimming!`);
  if (r.wentHome > 0) tips.push(`😞 ${r.wentHome} people waited all day for a lower price and went home without berries.`);
  if (r.types?.chef?.buyers) tips.push(`👨‍🍳 ${r.types.chef.buyers} chef${r.types.chef.buyers > 1 ? 's' : ''} bought 3 boxes each. Big customers matter!`);
  if (r.wentToRival > 3) tips.push(`${r.wentToRival} people went to the rival stand. Competition!`);
  if (r.sold === 0 && r.missed === 0) tips.push('Nobody bought anything. Was your price too high?');
  if (r.spoiled > 0) tips.push(`${r.spoiled} boxes went squishy and were thrown away. That's waste!`);
  if (r.sold > 0 && r.price < today.farmerPrice) tips.push('Uh-oh: you sold for LESS than the farmer charged you. Every sale lost money!');
  if (r.priceChanges > 0) tips.push(`You changed your price ${r.priceChanges} time${r.priceChanges > 1 ? 's' : ''} during the day.`);
  if (r.deals > 0) tips.push(`You made ${r.deals} deal${r.deals > 1 ? 's' : ''} 🤝 with customers who said no. Selling to different people at different prices is called price discrimination!`);
  if (r.tipMoney > 0) tips.push(`🫙 ${r.tippers} happy customer${r.tippers > 1 ? 's' : ''} left you $${r.tipMoney.toFixed(2)} in tips! People tip more when they get a good deal (consumer surplus) and good service.`);
  if (r.restocked > 0) tips.push(`You called the farmer for ${r.restocked} more boxes. Rush delivery cost $${r.restockCost.toFixed(2)}: getting things fast costs extra!`);
  if (r.forecastWrong) tips.push('Surprise! The weather forecast was wrong. That\'s risk!');
  if (r.rent && r.sold === 0) tips.push('You still paid rent even though you sold nothing. That\'s a fixed cost!');
  if (r.tax) tips.push(`The town collected $${r.tax.toFixed(2)} in taxes.`);
  if (today.priceCap && r.missed > 0) tips.push('The price ceiling made berries cheap, so lots of people wanted them. That\'s a shortage!');
  if (r.debtInterest > 0) tips.push(`Your loan grew by $${r.debtInterest.toFixed(2)} in interest overnight.`);
  return tips;
}

// Answer one quiz question (one per principle card).
// After the LAST question of the day, move to the next day (or end the game).
export function answerQuiz(game, lesson, cardIndex, choice) {
  if (game.phase !== 'quiz') throw new Error('No quiz right now.');
  const card = lesson.cards[cardIndex];
  if (!card) throw new Error('That question doesn\'t exist.');
  const answers = (game.quizzes[game.day] ??= lesson.cards.map(() => null));
  if (answers[cardIndex] !== null) throw new Error('You already answered that one.');

  const correct = Number(choice) === card.quiz.answer;
  answers[cardIndex] = correct;
  if (correct) game.money = round2(game.money + SETTINGS.quizBonus);

  const done = answers.every((a) => a !== null);
  if (done) nextDay(game);
  return { correct, done, rightAnswer: card.quiz.choices[card.quiz.answer], why: card.quiz.why };
}

export function quizStats(game) {
  const all = Object.values(game.quizzes).flat().filter((a) => a !== null);
  return { right: all.filter(Boolean).length, total: all.length };
}

function nextDay(game) {
  const canBorrow = game.day + 1 >= UNLOCK.loan && game.debt < SETTINGS.maxDebt - 10;
  const broke = game.money < game.today.farmerPrice && boxesOnHand(game) === 0 && game.bank <= 0 && !canBorrow;
  if (game.day >= SETTINGS.totalDays || broke) {
    game.phase = 'over';
    game.broke = broke && game.day < SETTINGS.totalDays;
  } else {
    game.day += 1;
    game.today = makeToday(game.day, game);
    game.phase = 'playing';
  }
}

// Your score = wallet + piggy bank − what you still owe the bank.
export function finalScore(game) {
  return round2(game.money + game.bank - game.debt);
}
