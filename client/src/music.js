// =============================================================
//  BACKGROUND MUSIC, made with a tiny "sequencer".
//  A sequencer is like a music box: it walks through a list of
//  steps, and on each step it plays the notes written there.
//  Each song is 4 bars × 8 steps = 32 steps, then it loops.
// =============================================================
import { getAudio } from './sound.js';

// Turn a note name like "C5" or "G#4" into a frequency (Hz).
const NOTE_INDEX = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
function freq(note) {
  const name = note.slice(0, -1);
  const octave = Number(note.slice(-1));
  const midi = 12 * (octave + 1) + NOTE_INDEX[name];
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// "_" means rest. Each bar has 8 steps (eighth notes).
const SONGS = {
  // Calm: for reading lessons and shopping. Chords: C – Am – F – G
  calm: {
    bpm: 96,
    lead: 'triangle', leadVol: 0.05,
    chords: [['C3', 'E4', 'G4'], ['A2', 'C4', 'E4'], ['F2', 'A3', 'C4'], ['G2', 'B3', 'D4']],
    melody: [
      'E5', '_', 'G5', '_', 'E5', 'D5', 'C5', '_',
      'C5', '_', 'E5', '_', 'A5', '_', 'G5', '_',
      'F5', '_', 'A5', '_', 'G5', 'F5', 'E5', '_',
      'D5', '_', 'G5', '_', 'F5', 'E5', 'D5', '_',
    ],
    drums: false,
  },
  // Bouncy: for selling days. Chords: C – F – G – C
  market: {
    bpm: 128,
    lead: 'square', leadVol: 0.025,
    chords: [['C3', 'E4', 'G4'], ['F2', 'A3', 'C4'], ['G2', 'B3', 'D4'], ['C3', 'E4', 'G4']],
    melody: [
      'G5', 'E5', 'G5', 'C6', '_', 'G5', 'E5', '_',
      'A5', 'F5', 'A5', 'C6', '_', 'A5', 'F5', '_',
      'B5', 'G5', 'B5', 'D6', '_', 'B5', 'G5', 'F5',
      'E5', 'G5', 'C6', '_', 'G5', '_', 'C5', '_',
    ],
    drums: true,
  },
  // Rainy: soft, in a minor key. Chords: Am – F – C – E
  rainy: {
    bpm: 84,
    lead: 'triangle', leadVol: 0.05,
    chords: [['A2', 'C4', 'E4'], ['F2', 'A3', 'C4'], ['C3', 'E3', 'G3'], ['E2', 'G#3', 'B3']],
    melody: [
      'A4', '_', 'C5', '_', 'E5', '_', 'D5', 'C5',
      'C5', '_', 'A4', '_', 'F4', '_', 'A4', '_',
      'G4', '_', 'C5', '_', 'E5', '_', 'G5', '_',
      'G#4', '_', 'B4', '_', 'E5', '_', 'D5', '_',
    ],
    drums: false,
  },
};

let musicOn = true;
try {
  musicOn = localStorage.getItem('bb-music') !== '0';
} catch {
  /* storage blocked */
}

let unlocked = false;   // browsers only allow sound after the player clicks something
let wanted = null;      // which song the game wants right now
let playing = null;     // which song is actually playing
let speed = 1;
let timer = null;
let step = 0;
let nextTime = 0;
let bus = null;         // the music's volume knob

function note(ac, f, type, vol, start, dur) {
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.value = f;
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(vol, start + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(g).connect(bus);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

function drum(ac, start, kind) {
  if (kind === 'kick') {
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.frequency.setValueAtTime(140, start);
    osc.frequency.exponentialRampToValueAtTime(45, start + 0.12);
    g.gain.setValueAtTime(0.12, start);
    g.gain.exponentialRampToValueAtTime(0.0001, start + 0.15);
    osc.connect(g).connect(bus);
    osc.start(start);
    osc.stop(start + 0.2);
  } else {
    // hi-hat: a tiny burst of noise
    const len = Math.floor(ac.sampleRate * 0.03);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ac.createBufferSource();
    src.buffer = buf;
    const hp = ac.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 6000;
    const g = ac.createGain();
    g.gain.value = 0.04;
    src.connect(hp).connect(g).connect(bus);
    src.start(start);
  }
}

function playStep(ac, song, i, t, stepDur) {
  const bar = Math.floor(i / 8) % 4;
  const beat = i % 8;
  const chord = song.chords[bar];
  // bass on beats 1 and 3
  if (beat === 0 || beat === 4) note(ac, freq(chord[0]), 'sine', 0.09, t, stepDur * 3.5);
  // soft chord "pad" plucks on the off-beats
  if (beat % 2 === 1) {
    note(ac, freq(chord[1]), 'triangle', 0.018, t, stepDur * 1.5);
    note(ac, freq(chord[2]), 'triangle', 0.018, t, stepDur * 1.5);
  }
  const m = song.melody[i];
  if (m !== '_') note(ac, freq(m), song.lead, song.leadVol, t, stepDur * 1.8);
  if (song.drums) {
    if (beat === 0 || beat === 4) drum(ac, t, 'kick');
    if (beat % 2 === 1) drum(ac, t, 'hat');
  }
}

function schedule() {
  const ac = getAudio();
  if (!ac || !playing) return;
  const song = SONGS[playing];
  const stepDur = 60 / (song.bpm * speed) / 2;
  // If the tab was asleep, skip ahead instead of playing a pile of old notes.
  if (nextTime < ac.currentTime - 0.05) nextTime = ac.currentTime + 0.05;
  while (nextTime < ac.currentTime + 0.15) {
    playStep(ac, song, step, nextTime, stepDur);
    nextTime += stepDur;
    step = (step + 1) % 32;
  }
}

function stopNow() {
  clearInterval(timer);
  timer = null;
  playing = null;
  if (bus) {
    const ac = getAudio();
    const old = bus;
    old.gain.setTargetAtTime(0.0001, ac.currentTime, 0.15); // fade out
    setTimeout(() => old.disconnect(), 800);
    bus = null;
  }
}

function startNow() {
  const ac = getAudio();
  if (!ac || !wanted) return;
  bus = ac.createGain();
  bus.gain.setValueAtTime(0.0001, ac.currentTime);
  bus.gain.exponentialRampToValueAtTime(1, ac.currentTime + 0.6); // fade in
  bus.connect(ac.destination);
  playing = wanted;
  step = 0;
  nextTime = ac.currentTime + 0.1;
  timer = setInterval(schedule, 25);
}

function update() {
  if (!unlocked || !musicOn || !wanted) {
    if (playing) stopNow();
    return;
  }
  if (playing !== wanted) {
    if (playing) stopNow();
    startNow();
  }
}

// Which song should play? (null = silence). tempo lets Festival Day go faster.
export function playMusic(name, tempo = 1) {
  wanted = name;
  speed = tempo;
  update();
}

// Call this on the player's first click/key press.
export function unlockMusic() {
  if (unlocked) return;
  unlocked = true;
  update();
}

export function isMusicOn() {
  return musicOn;
}

export function setMusicOn(on) {
  musicOn = on;
  try {
    localStorage.setItem('bb-music', on ? '1' : '0');
  } catch {
    /* ignore */
  }
  update();
}
