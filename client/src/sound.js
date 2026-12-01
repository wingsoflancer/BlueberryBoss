// =============================================================
//  SOUND EFFECTS, made from math with the Web Audio API!
//  A sound is a wave. We pick how fast it wiggles (frequency, in Hz),
//  its shape (sine = smooth, square = beepy, sawtooth = buzzy),
//  and how loud it is over time.
// =============================================================

let ctx = null;
let rain = null;
let muted = false;
try {
  muted = localStorage.getItem('bb-muted') === '1';
} catch {
  /* storage blocked: that's fine */
}

export function getAudio() {
  return audio();
}

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

// Play one note.
function tone({ freq, type = 'sine', dur = 0.15, vol = 0.15, at = 0, slideTo }) {
  if (muted) return;
  const ac = audio();
  if (!ac) return;
  const start = ac.currentTime + at;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + dur);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(vol, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

// Don't play the same sound too many times at once (festival day is busy!).
const lastPlayed = {};
function tooSoon(name, ms) {
  const now = performance.now();
  if (now - (lastPlayed[name] || 0) < ms) return true;
  lastPlayed[name] = now;
  return false;
}

// Musical notes we use (frequencies in Hz)
const C5 = 523, E5 = 659, G5 = 784, C6 = 1047, E6 = 1319, A5 = 880;

export const sfx = {
  click: () => tone({ freq: 660, type: 'triangle', dur: 0.05, vol: 0.06 }),
  cash: () => {
    if (tooSoon('cash', 70)) return;
    tone({ freq: E6, type: 'square', dur: 0.07, vol: 0.05 });
    tone({ freq: 1760, type: 'square', dur: 0.12, vol: 0.05, at: 0.06 });
  },
  nope: () => {
    if (tooSoon('nope', 110)) return;
    tone({ freq: 330, type: 'triangle', dur: 0.14, vol: 0.06, slideTo: 220 });
  },
  sad: () => {
    if (tooSoon('sad', 150)) return;
    tone({ freq: 240, type: 'sawtooth', dur: 0.3, vol: 0.035, slideTo: 150 });
  },
  priceUp: () => tone({ freq: 500, type: 'sine', dur: 0.08, vol: 0.08, slideTo: 750 }),
  priceDown: () => tone({ freq: 750, type: 'sine', dur: 0.08, vol: 0.08, slideTo: 500 }),
  bell: () => [A5, 1109, E6].forEach((f, i) => tone({ freq: f, dur: 0.5, vol: 0.08, at: i * 0.12 })),
  // a coin dropping in the tip jar: three quick high "tinks"
  tip: () => {
    if (tooSoon('tip', 120)) return;
    [2093, 2637, 3136].forEach((f, i) => tone({ freq: f, type: 'sine', dur: 0.12, vol: 0.05, at: i * 0.06 }));
  },
  page: () => tone({ freq: 900, type: 'sine', dur: 0.09, vol: 0.05, slideTo: 1300 }),
  closing: () => [E6, 1109, A5, 659].forEach((f, i) => tone({ freq: f, dur: 0.4, vol: 0.08, at: i * 0.15 })),
  correct: () => [C5, E5, G5, C6].forEach((f, i) => tone({ freq: f, type: 'triangle', dur: 0.2, vol: 0.1, at: i * 0.08 })),
  wrong: () => tone({ freq: 200, type: 'square', dur: 0.35, vol: 0.05, slideTo: 130 }),
  fanfare: () =>
    [C5, E5, G5, C6, G5, C6].forEach((f, i) =>
      tone({ freq: f, type: 'triangle', dur: i === 5 ? 0.6 : 0.18, vol: 0.1, at: i * 0.15 })
    ),
};

// Soft rain noise for rainy days.
export function startRain() {
  if (muted || rain) return;
  const ac = audio();
  if (!ac) return;
  const buffer = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = ac.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = ac.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 1100;
  const gain = ac.createGain();
  gain.gain.value = 0.035;
  src.connect(filter).connect(gain).connect(ac.destination);
  src.start();
  rain = src;
}

export function stopRain() {
  if (rain) {
    rain.stop();
    rain = null;
  }
}

export function isMuted() {
  return muted;
}

export function setMuted(value) {
  muted = value;
  if (muted) stopRain();
  try {
    localStorage.setItem('bb-muted', value ? '1' : '0');
  } catch {
    /* ignore */
  }
}
