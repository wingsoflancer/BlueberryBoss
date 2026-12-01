// =============================================================
//  HELP TIPS: advice for players.
//  1. GUIDE        – the 💡 Tips panel (open any time from the top bar)
//  2. tipOfTheDay  – one tip shown in the shop, matched to the day
//  3. FIRST_TIME   – little pop-ups the first time something happens
// =============================================================

export const GUIDE = [
  {
    title: '🚀 Getting started',
    tips: [
      'Buy boxes from the farmer for less than you sell them. The difference is your profit on each box.',
      'Start with about 15–20 boxes and a price around the "fair price" (about $8). Then experiment!',
      'Read the principle cards: they explain WHY things happen at your stand.',
    ],
  },
  {
    title: '🏷️ Picking a price',
    tips: [
      'Lots of 😬 faces? Your price is too high for most people. Try lowering it.',
      'Everyone buying and you\'re selling out fast? You can probably charge a bit more.',
      'You can change your price DURING the day with the buttons or the ↑ ↓ keys.',
      'Never sell for less than the farmer charged you, unless your berries are about to spoil.',
    ],
  },
  {
    title: '🙋 Customers',
    tips: [
      'Tap anyone to hear what they think!',
      'Customers who think your price is too high (😬) wait in the waiting area. Their bubble 💭 shows the price they wish for.',
      'Lower your price to a waiting customer\'s wish and they buy right away, but everyone after them pays the lower price too!',
      'Tap a waiting 💭 or 🏪 customer: they\'ll tell you the most they\'d pay. Tap ✓ to make the deal (just for them).',
      'Tap a 😋 buyer to say thanks. About half of them will leave you a $1 tip!',
      'Buyers who get a great deal (your price is well below the most they\'d pay) sometimes tip on their own.',
      'A helper and the Fancy Stand mean better service, so people tip more often.',
    ],
  },
  {
    title: '👥 Customer types',
    tips: [
      '🙂 Shopper: an ordinary customer.',
      '🧒 Kid: only has pocket money, so a small budget.',
      '👵 Grandparent: walks slowly and tips often.',
      '📸 Tourist: on holiday, happy to pay more.',
      '👨‍🍳 Chef: buys 3 boxes at once! Keep enough boxes.',
      '🔍 Bargain Hunter: small budget, waits for a good price.',
      '💜 Berry Fan: loves blueberries and pays extra.',
    ],
  },
  {
    title: '📦 Boxes & restocking',
    tips: [
      'Sold out early? Press ⏸ Pause & restock (or P) to call the farmer. Rush delivery costs 25% more per box.',
      'Leftover boxes spoil after 2 nights (from Day 5), so don\'t buy a mountain "just in case".',
      'Sunny days bring more customers; rainy days bring fewer. Buy boxes to match the forecast.',
      'From Day 11, buying 20+ boxes gets a discount. Only worth it if you can sell them!',
    ],
  },
  {
    title: '💰 Money',
    tips: [
      'Your wallet goes up live as you sell. Watch it in the top bar!',
      'Keep some money aside for surprises, like a rainy day (an emergency fund).',
      'The Piggy Bank (Day 10+) grows 5% a day. A loan (Day 16+) costs 3% a day. Pay loans back before Day 21 ends!',
      'Every right quiz answer is worth $5, so read the principle cards carefully.',
    ],
  },
  {
    title: '🎮 Controls',
    tips: [
      '↑ ↓ keys: change your price.  P: pause.',
      '1× 2× 4×: change how fast the day goes.  ⏩ Finish the day: skip to closing time.',
      '🎵 and 🔊 in the top bar turn music and sound effects on or off.',
    ],
  },
];

// Advice that matches what's happening TODAY.
export function tipsForToday(today) {
  const f = today.features;
  const tips = [];
  if (today.festival) tips.push('🎉 Festival! 3× more people. Buy lots of boxes, hire a helper, and pay back any loan.');
  if (today.priceCap) tips.push(`🚫 Price limit today: ${'$' + today.priceCap.toFixed(2)}. Lots of people will want berries, so buy extra boxes.`);
  if (today.day === 8) tips.push('⛈️ Berries cost more today. Think about raising your price a little.');
  if (f.weather && today.forecast === 'sunny') tips.push('☀️ Sunny forecast: expect a crowd. Buy more boxes than usual.');
  if (f.weather && today.forecast === 'rainy') tips.push('🌧️ Rainy forecast: fewer people. Buy fewer boxes.');
  if (today.risky) tips.push('🎲 The forecast might be wrong! Keep some money for a rush delivery just in case.');
  if (today.rivalPrice) tips.push(`🏪 The rival charges ${'$' + today.rivalPrice.toFixed(2)}. Much higher than that and people walk over (tap them to make a deal!).`);
  if (f.helper) tips.push('🧑‍🤝‍🧑 Alone you can only serve 40 people. On busy days a helper pays for itself, and gets you more tips.');
  if (f.rent) tips.push('🏠 Rent is $10 a day even if you sell nothing, so make sure you sell at least a few boxes.');
  if (f.demandCurve) tips.push('📊 Use the Demand Curve chart in the shop to pick your price.');
  if (!tips.length) tips.push('Try a price, then watch the faces: 😋 means yes, 😬 means too pricey.');
  return tips;
}

export function tipOfTheDay(today) {
  return tipsForToday(today)[0];
}

// First-time pop-ups (each one shows only once).
export const FIRST_TIME = {
  tap: '👆 Tip: You can tap customers! 😬 and 🏪 customers will tell you the most they\'d pay.',
  tip: '🫙 A customer left a TIP! People tip when they get a good deal or good service. Tap 😋 buyers to say thanks, and some will tip $1.',
  soldout: '🚚 Tip: Sold out! Press ⏸ Pause & restock (or P) to call the farmer for more boxes.',
  rival: '🏪 Tip: A rival opened! If your price is much higher than theirs, customers walk over. Tap them to make a deal.',
  pricey: '😬 Tip: Lots of people think your price is too high. Lower it, or tap them to hear their offer.',
  speed: '⏩ Tip: Want the day to go faster? Try 2× or 4× speed below.',
  waiting: '⏳ Tip: People who think your price is too high now WAIT in the waiting area. Their bubble 💭 shows their wish. Lower your price to it, or tap them to make a deal!',
  waited: '😋 Waiting customers bought when your price reached their wish! Starting high and lowering later is called price skimming.',
  chef: '👨‍🍳 Tip: A chef is coming! Chefs buy 3 boxes at once, so make sure you have enough.',
};

const KEY = 'bb-seen-tips';

function loadSeen() {
  try {
    return new Set(JSON.parse(localStorage.getItem(KEY) || '[]'));
  } catch {
    return new Set();
  }
}

let seen = loadSeen();

export function hasSeen(name) {
  return seen.has(name);
}

export function markSeen(name) {
  seen.add(name);
  try {
    localStorage.setItem(KEY, JSON.stringify([...seen]));
  } catch {
    /* storage blocked: tips will just show again next time */
  }
}

export function resetSeen() {
  seen = new Set();
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
