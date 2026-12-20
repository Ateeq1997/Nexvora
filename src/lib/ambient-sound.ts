/**
 * Generated ambient sound (Web Audio, no audio files): a soft evolving pad
 * plus a quiet chime when the home scenes change. Browsers only allow audio
 * after a user gesture, so nothing plays until the visitor clicks.
 * The on/off preference is remembered in localStorage.
 */

const STORAGE_KEY = "maxnet-sound";
const VOLUME = 0.32;

let audio: AudioContext | null = null;
let master: GainNode | null = null;
let enabled = true;
let started = false;
const listeners = new Set<() => void>();

if (typeof window !== "undefined") {
  try {
    enabled = localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    enabled = true;
  }
}

function emit() {
  for (const listener of listeners) listener();
}

export function subscribeSound(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const soundEnabled = () => enabled;
export const soundServerSnapshot = () => true;

function build() {
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return;
  audio = new Ctx();
  master = audio.createGain();
  master.gain.value = 0;
  master.connect(audio.destination);

  // Warm low-pass filter with a slow LFO sweep.
  const filter = audio.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 520;
  filter.Q.value = 0.7;
  filter.connect(master);
  const lfo = audio.createOscillator();
  const lfoGain = audio.createGain();
  lfo.frequency.value = 0.05;
  lfoGain.gain.value = 260;
  lfo.connect(lfoGain).connect(filter.frequency);
  lfo.start();

  // Pad: an open fifth chord, slightly detuned for movement.
  const notes = [55, 82.41, 110, 164.81, 220];
  notes.forEach((freq, i) => {
    for (const detune of [-6, 7]) {
      const osc = audio!.createOscillator();
      osc.type = i < 2 ? "sine" : "triangle";
      osc.frequency.value = freq;
      osc.detune.value = detune;
      const gain = audio!.createGain();
      gain.gain.value = 0.05 / (i + 1);
      osc.connect(gain).connect(filter);
      osc.start();
    }
  });

  // Airy noise bed.
  const length = audio.sampleRate * 2;
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  const noise = audio.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;
  const band = audio.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 900;
  band.Q.value = 0.4;
  const noiseGain = audio.createGain();
  noiseGain.gain.value = 0.012;
  noise.connect(band).connect(noiseGain).connect(master);
  noise.start();
}

function fadeTo(value: number) {
  if (!audio || !master) return;
  const now = audio.currentTime;
  master.gain.cancelScheduledValues(now);
  master.gain.setValueAtTime(master.gain.value, now);
  master.gain.linearRampToValueAtTime(value, now + 1.2);
}

/** Call from a user gesture (click / key). Starts audio if sound is on. */
export function startSound() {
  if (typeof window === "undefined") return;
  started = true;
  if (!enabled) return;
  if (!audio) build();
  void audio?.resume();
  fadeTo(VOLUME);
}

export function setSoundEnabled(next: boolean) {
  enabled = next;
  try {
    localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
  } catch {
    // Ignore storage errors (private mode).
  }
  if (next) {
    // The toggle click is itself a user gesture.
    startSound();
  } else {
    fadeTo(0);
  }
  emit();
}

/** Soft pentatonic chime, e.g. on scene change. */
export function chime() {
  if (!audio || !master || !enabled || !started) return;
  const scale = [440, 493.88, 587.33, 659.25, 783.99];
  const freq = scale[(Math.random() * scale.length) | 0];
  const now = audio.currentTime;
  const osc = audio.createOscillator();
  osc.type = "sine";
  osc.frequency.value = freq;
  const gain = audio.createGain();
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.05, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
  osc.connect(gain).connect(master);
  osc.start(now);
  osc.stop(now + 2.3);
}
