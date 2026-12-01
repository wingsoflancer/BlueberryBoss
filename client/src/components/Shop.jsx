import { useState } from 'react';
import { money } from '../api.js';
import DemandCurve from './DemandCurve.jsx';
import Scene from '../art/Scene.jsx';
import { tipOfTheDay } from '../tips.js';
import {
  BerryBox, Farmer, WeatherIcon, RivalStand, SignIcon, HelperIcon, FancyIcon, Piggy, BankIcon,
  RentIcon, TaxIcon, StopIcon, Festival, Storm,
} from '../art/Icons.jsx';

// Bulk discount rule (same as the server, just so we can show the price).
function costFor(today, boxes) {
  let discount = 0;
  if (today.features.bulk) {
    if (boxes >= 40) discount = 0.3;
    else if (boxes >= 20) discount = 0.2;
  }
  return { total: boxes * today.farmerPrice * (1 - discount), discount };
}

export default function Shop({ game, onOpen }) {
  const { today, settings } = game;
  const f = today.features;
  const last = game.history[game.history.length - 1];
  const cap = today.priceCap;

  const [buy, setBuy] = useState(last ? last.bought : 15);
  const [price, setPrice] = useState(() => {
    const start = Math.round((last ? last.price : today.fairPrice) * 2) / 2;
    return cap ? Math.min(start, cap) : start;
  });
  const [sign, setSign] = useState(false);
  const [helper, setHelper] = useState(false);
  const [fancy, setFancy] = useState(false);
  const [bankMove, setBankMove] = useState(0);
  const [loanMove, setLoanMove] = useState(0);

  const cost = costFor(today, buy);
  const extras =
    (sign ? settings.signCost : 0) +
    (helper ? settings.helperCost : 0) +
    (fancy ? settings.fancyCost : 0) +
    (f.rent ? settings.rent : 0);
  const walletAfter = game.money - bankMove + loanMove - cost.total - extras;
  const canBorrow = settings.maxDebt - game.debt;

  let problem = '';
  if (walletAfter < -0.001) problem = 'not enough money!';
  else if (-bankMove > game.bank + 0.001) problem = 'the Piggy Bank doesn\'t have that much.';
  else if (loanMove > canBorrow + 0.001) problem = `the bank only lends ${money(canBorrow)} more.`;
  else if (-loanMove > game.debt + 0.001) problem = 'you can\'t pay back more than you owe.';
  else if (cap && price > cap) problem = `the town's price limit is ${money(cap)}.`;
  else if (price < 0.5) problem = 'the lowest price is $0.50.';

  const profitPerBox = price - today.farmerPrice * (1 - cost.discount);
  const priceMax = cap ?? Math.ceil(today.fairPrice * 2.5);

  return (
    <div className="shop">
      {/* --- a picture of your stand, updating as you choose --- */}
      <Scene
        weather={today.forecast} boxes={game.boxes + buy} price={price}
        sign={sign} helper={helper} fancy={game.fancy || fancy}
        rivalPrice={today.rivalPrice} priceCap={cap}
      />

      {/* --- Today's news --- */}
      <div className="card news">
        <h2>📰 Today's News</h2>
        <div className="news-grid">
          <NewsItem icon={<WeatherIcon kind={today.forecast} />} title={f.weather ? 'Forecast' : 'Weather'}
            text={today.weather.label + (today.risky ? ' (maybe…)' : '')} />
          <NewsItem icon={<Farmer />} title="Farmer's price" text={`${money(today.farmerPrice)} per box`} />
          {today.rivalPrice && <NewsItem icon={<RivalStand />} title="Rival's price" text={`${money(today.rivalPrice)} per box`} />}
          {today.festival && <NewsItem icon={<Festival />} title="Festival!" text="3× more people today" />}
          {today.day === 8 && <NewsItem icon={<Storm />} title="Storm!" text="Berries cost extra today" />}
          {f.rent && <NewsItem icon={<RentIcon />} title="Rent" text={`${money(settings.rent)} today`} />}
          {f.tax && <NewsItem icon={<TaxIcon />} title="Sales tax" text={`${settings.taxRate * 100}% of sales`} />}
          {cap && <NewsItem icon={<StopIcon />} title="Price limit" text={`Max ${money(cap)} per box`} />}
          {game.fancy && <NewsItem icon={<FancyIcon />} title="Fancy Stand" text="Customers pay 30% more" />}
        </div>
        <p className="tip-of-day">💡 <b>Tip of the day:</b> {tipOfTheDay(today)} <span className="muted">(More in the 💡 button at the top.)</span></p>
      </div>

      {today.demandCurve && <DemandCurve curve={today.demandCurve} price={price} boxes={buy + game.boxes} weather={today.weather} />}

      {/* --- Choices --- */}
      <div className="card">
        <h2>🛒 Get Ready for the Day</h2>

        <div className="field field-pic">
          <BerryBox size={56} />
          <div className="grow">
            <span className="field-title">How many boxes to buy?</span>
            <div className="row">
              <input type="range" min="0" max={today.festival ? 150 : 80} value={buy} aria-label="Boxes to buy"
                onChange={(e) => setBuy(Number(e.target.value))} />
              <input type="number" min="0" max="500" value={buy} className="num-input" aria-label="Boxes to buy"
                onChange={(e) => setBuy(Math.max(0, Math.floor(Number(e.target.value) || 0)))} />
            </div>
            <small>
              Costs {money(cost.total)}
              {cost.discount > 0 && <b className="good-text"> ({cost.discount * 100}% bulk discount!)</b>}
              {game.boxes > 0 && ` · You already have ${game.boxes} boxes from yesterday`}
            </small>
          </div>
        </div>

        <div className="field field-pic">
          <div className="price-chip">{money(price)}</div>
          <div className="grow">
            <span className="field-title">Opening price per box <span className="muted">(you can change it during the day!)</span></span>
            <div className="row">
              <input type="range" min="1" max={priceMax} step="0.5" value={Math.min(price, priceMax)} aria-label="Opening price"
                onChange={(e) => setPrice(Number(e.target.value))} />
              <input type="number" min="0.5" step="0.5" value={price} className="num-input" aria-label="Opening price"
                onChange={(e) => setPrice(Number(e.target.value) || 0)} />
            </div>
            <small className={profitPerBox < 0 ? 'bad-text' : ''}>
              You earn {money(profitPerBox)} on each box you sell
              {f.tax && ' (before tax)'}
              {profitPerBox < 0 && ' (that is a LOSS!)'}
            </small>
          </div>
        </div>

        {(f.sign || f.helper || (f.fancy && !game.fancy)) && (
          <div className="items">
            {f.sign && (
              <ItemCard on={sign} onToggle={() => setSign(!sign)} pic={<SignIcon size={56} />}
                title="Sign" price={settings.signCost} text="40% more people come by" />
            )}
            {f.helper && (
              <ItemCard on={helper} onToggle={() => setHelper(!helper)} pic={<HelperIcon size={56} />}
                title="Helper" price={settings.helperCost} text={`Serve ${settings.helperCapacity} people, not ${settings.soloCapacity}`} />
            )}
            {f.fancy && !game.fancy && (
              <ItemCard on={fancy} onToggle={() => setFancy(!fancy)} pic={<FancyIcon size={56} />}
                title="Fancy Stand" price={settings.fancyCost} text="People pay 30% more, forever!" />
            )}
          </div>
        )}

        {f.bank && (
          <MoneyMover
            pic={<Piggy size={56} />}
            title={`Piggy Bank: ${money(game.bank)} (earns 5% a day)`}
            hint="Positive = put money in. Negative = take money out."
            value={bankMove} onChange={setBankMove}
            quick={[['Take all out', -game.bank]]}
          />
        )}
        {f.loan && (
          <MoneyMover
            pic={<BankIcon size={56} />}
            title={`Bank Loan: you owe ${money(game.debt)} (grows 3% a day)`}
            hint={`Positive = borrow (up to ${money(canBorrow)} more). Negative = pay back.`}
            value={loanMove} onChange={setLoanMove}
            quick={game.debt > 0 ? [['Pay it all back', -game.debt]] : []}
          />
        )}

        <div className="summary-box">
          {f.rent && <div>Rent: −{money(settings.rent)}</div>}
          <div className={`summary ${problem ? 'summary-bad' : ''}`}>
            Wallet after shopping: <b>{money(walletAfter)}</b>
            {problem && ` — ${problem}`}
          </div>
        </div>

        <button className="btn btn-big" disabled={!!problem}
          onClick={() => onOpen({ buy, price, sign, helper, fancy, bankMove, loanMove })}>
          🏪 Open the stand!
        </button>
      </div>
    </div>
  );
}

function NewsItem({ icon, title, text }) {
  return (
    <div className="news-item">
      <span className="news-icon">{icon}</span>
      <div><div className="news-title">{title}</div><div>{text}</div></div>
    </div>
  );
}

// A picture card you can tap to buy (or un-buy) something.
function ItemCard({ on, onToggle, pic, title, price, text }) {
  return (
    <button type="button" className={`item ${on ? 'item-on' : ''}`} onClick={onToggle} aria-pressed={on}>
      <span className="item-check">{on ? '✓' : '+'}</span>
      {pic}
      <span className="item-title">{title}</span>
      <span className="item-price">{money(price)}</span>
      <span className="item-text">{text}</span>
    </button>
  );
}

// A number box with quick buttons, for moving money in and out.
function MoneyMover({ pic, title, hint, value, onChange, quick }) {
  return (
    <div className="field field-pic">
      {pic}
      <div className="grow">
        <span className="field-title">{title}</span>
        <div className="row row-wrap">
          {quick.map(([label, amount]) => (
            <button key={label} type="button" className="btn btn-small btn-ghost" onClick={() => onChange(amount)}>{label}</button>
          ))}
          <input type="number" step="5" value={value} className="num-input wide" aria-label={title}
            onChange={(e) => onChange(Number(e.target.value) || 0)} />
          <button type="button" className="btn btn-small btn-ghost" onClick={() => onChange(0)}>Reset</button>
        </div>
        <small>{hint}</small>
      </div>
    </div>
  );
}
