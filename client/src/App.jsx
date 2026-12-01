import { useEffect, useState } from 'react';
import { api, money, save } from './api.js';
import { sfx, isMuted, setMuted } from './sound.js';
import { playMusic, unlockMusic, isMusicOn, setMusicOn } from './music.js';
import StartScreen from './components/StartScreen.jsx';
import LessonCard from './components/LessonCard.jsx';
import Shop from './components/Shop.jsx';
import LiveDay from './components/LiveDay.jsx';
import DayResults from './components/DayResults.jsx';
import PriceChart from './components/PriceChart.jsx';
import GameOver from './components/GameOver.jsx';
import TipsPanel from './components/TipsPanel.jsx';

// The game moves through these screens:
//   start → lesson → shop → live (the real-time day) → results (+ quiz) → lesson → ... → over
export default function App() {
  const [screen, setScreen] = useState('start');
  const [game, setGame] = useState(null);
  const [live, setLive] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [muted, setMutedState] = useState(isMuted());
  const [music, setMusicState] = useState(isMusicOn());
  const [liveWallet, setLiveWallet] = useState(null); // wallet during the live day (goes up with each sale)
  const [showTips, setShowTips] = useState(false);    // the 💡 Tips help guide

  // A little click sound for every button (price buttons have their own sounds).
  // The first click or key press also lets the music start (browsers require that).
  useEffect(() => {
    const onClick = (e) => {
      unlockMusic();
      const button = e.target.closest('button');
      if (button && !button.closest('[data-nosound]')) sfx.click();
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', unlockMusic);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', unlockMusic);
    };
  }, []);

  // Pick the right song for each screen.
  useEffect(() => {
    if (screen === 'live' && live) {
      if (live.weather.key === 'rainy') playMusic('rainy');
      else playMusic('market', game.today.festival ? 1.2 : 1);
    } else if (screen === 'over') {
      playMusic(null); // quiet, so the fanfare can shine
    } else {
      playMusic('calm');
    }
  }, [screen, live, game]);

  function toggleMute() {
    setMuted(!muted);
    setMutedState(!muted);
  }

  function toggleMusic() {
    setMusicOn(!music);
    setMusicState(!music);
  }

  async function run(action) {
    setError('');
    try {
      await action();
    } catch (err) {
      setError(err.message);
    }
  }

  const start = () =>
    run(async () => {
      const g = await api.newGame();
      save.set(g.id); // remember this game so you can continue later
      setGame(g);
      setResult(null);
      setScreen('lesson');
    });

  // Continue a saved game, right where you left off.
  const resume = (data) => {
    const g = data.game;
    setGame(g);
    setLive(null);
    setResult(null);
    if (g.phase === 'selling' && data.live) {
      setLive(data.live); // the day starts again from opening time
      setScreen('live');
    } else if (g.phase === 'quiz') {
      setResult(g.history[g.history.length - 1]);
      setScreen('results');
    } else if (g.phase === 'over') {
      setScreen('over');
    } else {
      setScreen('lesson');
    }
  };

  const openStand = (choices) =>
    run(async () => {
      const data = await api.startDay(game.id, choices);
      setGame(data.game);
      setLive(data.live);
      setScreen('live');
    });

  const closeStand = (timeline) =>
    run(async () => {
      const data = await api.endDay(game.id, timeline);
      setGame(data.game);
      setResult(data.result);
      setLive(null);
      setLiveWallet(null);
      setScreen('results');
    });

  const nextDay = (updatedGame) => {
    setGame(updatedGame);
    setScreen(updatedGame.phase === 'over' ? 'over' : 'lesson');
  };

  const muteButton = (
    <span className="sound-buttons">
      <button className="mute tips-button" onClick={() => setShowTips(true)} aria-label="Open tips" title="Tips">
        💡
      </button>
      <button className={`mute ${music ? '' : 'mute-off'}`} onClick={toggleMusic}
        aria-label={music ? 'Turn music off' : 'Turn music on'} title={music ? 'Music on' : 'Music off'}>
        🎵
      </button>
      <button className="mute" onClick={toggleMute} aria-label={muted ? 'Turn sound effects on' : 'Turn sound effects off'}
        title={muted ? 'Sound effects off' : 'Sound effects on'}>
        {muted ? '🔇' : '🔊'}
      </button>
    </span>
  );

  const tipsPanel = showTips && <TipsPanel today={game?.today} onClose={() => setShowTips(false)} />;

  if (screen === 'start') {
    return (
      <>
        <StartScreen onStart={start} onContinue={resume} error={error} muteButton={muteButton} />
        {tipsPanel}
      </>
    );
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">🫐 Blueberry Boss</div>
        <div className="stats">
          <Stat label="Day" value={`${Math.min(game.day, game.totalDays)} / ${game.totalDays}`} />
          <Stat label="Wallet" value={money(screen === 'live' && liveWallet != null ? liveWallet : game.money)} bump />
          {game.today.features.bank && <Stat label="Piggy Bank" value={money(game.bank)} />}
          {game.today.features.loan && <Stat label="Debt" value={money(game.debt)} />}
          {screen !== 'live' && <Stat label="Boxes" value={game.boxes} />}
          {muteButton}
        </div>
      </header>

      {error && <div className="error">⚠️ {error}</div>}
      {tipsPanel}

      <main className={`content ${screen === 'live' ? 'content-wide' : ''}`}>
        {screen === 'lesson' && <LessonCard lesson={game.lesson} onDone={() => setScreen('shop')} />}
        {screen === 'shop' && <Shop game={game} onOpen={openStand} />}
        {screen === 'live' && (
          <LiveDay key={game.day} game={game} live={live} onDone={closeStand} onWallet={setLiveWallet} frozen={showTips} />
        )}
        {screen === 'results' && <DayResults result={result} game={game} onNext={nextDay} onUpdate={setGame} run={run} />}
        {screen === 'over' && <GameOver game={game} onRestart={start} />}

        {game.history.length > 0 && !['over', 'live'].includes(screen) && (
          <PriceChart history={game.history} startMoney={game.settings.startMoney} totalDays={game.totalDays} />
        )}
      </main>
    </div>
  );
}

// bump: the number does a little "pop" every time it changes
function Stat({ label, value, bump }) {
  return (
    <div className="stat">
      <span className="stat-label">{label}</span>
      <span className={`stat-value ${bump ? 'stat-bump' : ''}`} key={bump ? value : undefined}>{value}</span>
    </div>
  );
}
