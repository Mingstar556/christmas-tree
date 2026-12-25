// Synthesizes Jingle Bells loop, chimes, Santa "Ho-Ho-Ho", and "Merry Christmas" SFX offline.

const NOTES = {
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
};

// [note, beats] — classic Jingle Bells chorus in C major
const MELODY = [
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4],
];

let ctx = null;
let masterGain = null;
let loopTimer = null;
let noiseBuffer = null;
let muted = false;
let running = false;

function ensureContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) {
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = muted ? 0 : 0.7;
    masterGain.connect(ctx.destination);
    // Short noise buffer for sleigh-bell shimmer
    const len = Math.floor(ctx.sampleRate * 0.08);
    noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function playBell(freq, startTime, dur, gainLevel = 0.14) {
  if (!ctx || !masterGain) return;
  const osc = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const env = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, startTime);
  overtone.type = 'sine';
  overtone.frequency.setValueAtTime(freq * 2, startTime);

  const overGain = ctx.createGain();
  overGain.gain.value = 0.28;

  env.gain.setValueAtTime(0.0001, startTime);
  env.gain.exponentialRampToValueAtTime(gainLevel, startTime + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

  osc.connect(env);
  overtone.connect(overGain);
  overGain.connect(env);
  env.connect(masterGain);

  osc.start(startTime);
  overtone.start(startTime);
  osc.stop(startTime + dur + 0.02);
  overtone.stop(startTime + dur + 0.02);
}

function playSleighShake(startTime, vol = 0.045) {
  if (!ctx || !masterGain || !noiseBuffer) return;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;
  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 5200;
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, startTime);
  g.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.075);
  src.connect(hp);
  hp.connect(g);
  g.connect(masterGain);
  src.start(startTime);
}

export function startJingleBells() {
  if (!ensureContext() || running) return;
  running = true;
  const beatSec = 0.29;
  const totalBeats = MELODY.reduce((acc, [, b]) => acc + b, 0);

  const schedulePass = () => {
    if (!running || !ctx) return;
    let t = ctx.currentTime + 0.05;
    for (const [note, beats] of MELODY) {
      playBell(NOTES[note], t, Math.max(beats * beatSec * 0.95, 0.22), 0.11);
      t += beats * beatSec;
    }
    const base = ctx.currentTime + 0.05;
    for (let b = 0; b < totalBeats; b += 1) {
      playSleighShake(base + b * beatSec, b % 2 === 0 ? 0.04 : 0.024);
    }
    loopTimer = setTimeout(schedulePass, totalBeats * beatSec * 1000 - 40);
  };

  schedulePass();
}

export function stopJingleBells() {
  running = false;
  if (loopTimer) {
    clearTimeout(loopTimer);
    loopTimer = null;
  }
}

export function playOpenChime() {
  if (!ensureContext() || muted) return;
  const t = ctx.currentTime + 0.01;
  [NOTES.C5, NOTES.E5, NOTES.G5, NOTES.C5 * 2].forEach((f, i) => {
    playBell(f, t + i * 0.065, 0.55, 0.16);
  });
}

// shortcut: uses Web Speech API for voice SFX with synthesized fallback, swap for recorded MP3 if custom studio voice is needed
function speak(text, opts = {}) {
  if (muted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = opts.rate ?? 0.92;
    u.pitch = opts.pitch ?? 1;
    u.volume = opts.volume ?? 0.95;
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => /en[-_]US/i.test(v.lang) && (opts.deep ? /male|daniel|fred|alex|aaron|google us/i.test(v.name) : /samantha|aria|google us|zira/i.test(v.name))) ||
      voices.find((v) => /^en/i.test(v.lang));
    if (preferred) u.voice = preferred;
    window.speechSynthesis.speak(u);
    return true;
  } catch {
    return false;
  }
}

export function playSantaHoHoHo() {
  if (!ensureContext() || muted) return;
  // Subtle warm low-voice cadence underneath the spoken laugh
  const t = ctx.currentTime + 0.04;
  [122, 134, 146].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 520;
    const start = t + i * 0.34;
    osc.frequency.setValueAtTime(freq, start);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.82, start + 0.24);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(0.09, start + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, start + 0.26);
    osc.connect(lp);
    lp.connect(g);
    g.connect(masterGain);
    osc.start(start);
    osc.stop(start + 0.28);
  });
  speak('Ho! Ho! Ho!', { rate: 0.78, pitch: 0.55, deep: true, volume: 1 });
}

export function playMerryChristmasSfx() {
  if (!ensureContext() || muted) return;
  const t = ctx.currentTime + 0.02;
  playBell(NOTES.G5, t, 0.7, 0.14);
  playBell(NOTES.C5 * 2, t + 0.12, 0.9, 0.14);
  speak('Merry Christmas!', { rate: 0.88, pitch: 0.85, deep: true, volume: 1 });
}

export function cancelSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

export function setMuted(next) {
  muted = next;
  if (masterGain && ctx) {
    masterGain.gain.setTargetAtTime(muted ? 0 : 0.7, ctx.currentTime, 0.04);
  }
  if (muted) cancelSpeech();
}

export function isMuted() {
  return muted;
}
