'use client';

// Runtime sound synthesis via Web Audio API.
// Design spec: see DESIGN-GUIDE.md §8.

const STORAGE_KEY = 'fs.sound.enabled';
const MASTER_GAIN = 0.25; // ≈ -12 dBFS

type GlobalAudio = typeof globalThis & {
  AudioContext?: typeof AudioContext;
  webkitAudioContext?: typeof AudioContext;
};

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let enabled = true;
let initialized = false;

function readStoredEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored !== 'false';
}

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (ctx) return ctx;
  const w = globalThis as GlobalAudio;
  const Ctor = w.AudioContext ?? w.webkitAudioContext;
  if (!Ctor) return null;
  ctx = new Ctor();
  master = ctx.createGain();
  master.gain.value = MASTER_GAIN;
  master.connect(ctx.destination);
  return ctx;
}

export function initSound() {
  if (initialized) return;
  initialized = true;
  enabled = readStoredEnabled();
}

export function isSoundEnabled() {
  return enabled;
}

export function setSoundEnabled(next: boolean) {
  enabled = next;
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, next ? 'true' : 'false');
  }
}

export function unlockAudio() {
  const c = getCtx();
  if (c?.state === 'suspended') void c.resume();
}

function canPlay(): { c: AudioContext; m: GainNode } | null {
  if (!enabled) return null;
  const c = getCtx();
  if (!c || !master) return null;
  if (c.state === 'suspended') void c.resume();
  return { c, m: master };
}

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

interface MarimbaOpts {
  midi: number;
  duration?: number;
  gain?: number;
  delay?: number;
  bright?: number;
}

// Warm marimba-like voice: sine fundamental + triangle 4th-harmonic tap for wood character.
function playMarimba(
  c: AudioContext,
  dest: AudioNode,
  { midi, duration = 0.45, gain = 0.55, delay = 0, bright = 0.12 }: MarimbaOpts,
) {
  const freq = midiToFreq(midi);
  const t0 = c.currentTime + delay;
  const attack = 0.004;
  const tEnd = t0 + duration;

  const body = c.createGain();
  body.gain.setValueAtTime(0, t0);
  body.gain.linearRampToValueAtTime(gain, t0 + attack);
  body.gain.exponentialRampToValueAtTime(0.0001, tEnd);
  body.connect(dest);

  const fund = c.createOscillator();
  fund.type = 'sine';
  fund.frequency.value = freq;
  fund.connect(body);
  fund.start(t0);
  fund.stop(tEnd + 0.02);

  const tap = c.createOscillator();
  tap.type = 'triangle';
  tap.frequency.value = freq * 4;
  const tg = c.createGain();
  tg.gain.setValueAtTime(0, t0);
  tg.gain.linearRampToValueAtTime(gain * bright, t0 + attack);
  tg.gain.exponentialRampToValueAtTime(0.0001, t0 + duration * 0.3);
  tap.connect(tg);
  tg.connect(dest);
  tap.start(t0);
  tap.stop(t0 + duration * 0.35);
}

// Pitch staircase: C4 base, whole-step per letter, wrap past C6.
function staircaseMidi(letterIndex: number): number {
  const base = 60; // C4
  const cap = 84; // C6
  const span = cap - base; // 24
  const steps = (letterIndex * 2) % (span + 2); // wrap
  return base + steps;
}

export function playCorrectLetter(letterIndex: number) {
  const ready = canPlay();
  if (!ready) return;
  playMarimba(ready.c, ready.m, {
    midi: staircaseMidi(letterIndex),
    duration: 0.22,
    gain: 0.5,
  });
}

export function playWordComplete(letterIndex: number) {
  const ready = canPlay();
  if (!ready) return;
  const root = staircaseMidi(letterIndex);
  // Major triad rooted at next staircase step.
  const notes = [root, root + 4, root + 7];
  notes.forEach((midi, i) => {
    playMarimba(ready.c, ready.m, {
      midi,
      duration: 0.4,
      gain: 0.55,
      delay: i * 0.08,
    });
  });
  // Crown: octave above root, slightly louder, longer tail.
  playMarimba(ready.c, ready.m, {
    midi: root + 12,
    duration: 0.6,
    gain: 0.6,
    delay: 0.24,
    bright: 0.18,
  });
}

export function playWrongLetter() {
  const ready = canPlay();
  if (!ready) return;
  const { c, m } = ready;
  const t0 = c.currentTime;
  const freq = midiToFreq(57); // A3
  const dur = 0.18;

  const g = c.createGain();
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(0.4, t0 + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  g.connect(m);

  const osc = c.createOscillator();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, t0);
  // Tiny downward pitch slide gives "boop" character without going buzzer.
  osc.frequency.exponentialRampToValueAtTime(freq * 0.85, t0 + dur);
  osc.connect(g);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function playTock(pitchMidi: number, gain: number, duration: number) {
  const ready = canPlay();
  if (!ready) return;
  const { c, m } = ready;
  const t0 = c.currentTime;
  const freq = midiToFreq(pitchMidi);

  const g = c.createGain();
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  g.connect(m);

  const osc = c.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq * 1.6, t0);
  osc.frequency.exponentialRampToValueAtTime(freq, t0 + 0.02);
  osc.connect(g);
  osc.start(t0);
  osc.stop(t0 + duration + 0.02);
}

export function playPrimaryPress() {
  playTock(50, 0.45, 0.12); // D3
}

export function playSecondaryPress() {
  playTock(62, 0.3, 0.1); // D4
}

function playSweep(direction: 'up' | 'down') {
  const ready = canPlay();
  if (!ready) return;
  const { c, m } = ready;
  const t0 = c.currentTime;
  const duration = 0.2;
  const start = direction === 'up' ? 55 : 74; // A3 or D5
  const end = direction === 'up' ? 74 : 55;

  const g = c.createGain();
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(0.2, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  g.connect(m);

  const osc = c.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(midiToFreq(start), t0);
  osc.frequency.exponentialRampToValueAtTime(
    midiToFreq(end),
    t0 + duration * 0.8,
  );
  osc.connect(g);
  osc.start(t0);
  osc.stop(t0 + duration + 0.02);
}

export function playModalOpen() {
  playSweep('up');
}

export function playModalClose() {
  playSweep('down');
}

export function playGameStart() {
  const ready = canPlay();
  if (!ready) return;
  // Warm "curtain up" cue: G3 → C4 ascending marimba, rooted below the
  // correct-letter staircase (C4) so it never collides with the first ding.
  const motif: Array<{ midi: number; delay: number }> = [
    { midi: 55, delay: 0.0 }, // G3
    { midi: 60, delay: 0.14 }, // C4
  ];
  for (const note of motif) {
    playMarimba(ready.c, ready.m, {
      midi: note.midi,
      duration: 0.38,
      gain: 0.5,
      delay: note.delay,
      bright: 0.15,
    });
  }
}

export function playSuccessJingle() {
  const ready = canPlay();
  if (!ready) return;
  // C-major fanfare: C5 E5 G5 C6 — ascending, last note held.
  const motif: Array<{
    midi: number;
    delay: number;
    duration: number;
    gain: number;
  }> = [
    { midi: 72, delay: 0.0, duration: 0.35, gain: 0.6 },
    { midi: 76, delay: 0.18, duration: 0.35, gain: 0.6 },
    { midi: 79, delay: 0.36, duration: 0.4, gain: 0.65 },
    { midi: 84, delay: 0.55, duration: 0.9, gain: 0.7 },
  ];
  for (const note of motif) {
    playMarimba(ready.c, ready.m, {
      midi: note.midi,
      duration: note.duration,
      gain: note.gain,
      delay: note.delay,
      bright: 0.18,
    });
  }
}
