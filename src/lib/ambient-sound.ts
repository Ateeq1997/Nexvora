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

  // Limiter on the output so the pad and chimes together can never clip.
  const limiter = audio.createDynamicsCompressor();
  limiter.threshold.value = -12;
  limiter.knee.value = 6;
  limiter.ratio.value = 12;
  limiter.attack.value = 0.003;
  limiter.release.value = 0.25;
  limiter.connect(audio.destination);

  master = audio.createGain();
  master.gain.value = 0;
  master.connect(limiter);

  // Gentle low-pass keeps the pad soft. It is fixed: sweeping it caused
  // zipper noise on some devices.
  const filter = audio.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1400;
  filter.Q.value = 0.5;
  filter.connect(master);

  // Pad: pure sine tones only (no triangle buzz, no noise hiss), pitched
  // above 100 Hz so laptop and phone speakers reproduce them cleanly.
  // Each voice swells slowly on its own LFO for movement instead of detune
  // beating, which sounded like a wobble.
  const notes = [110, 164.81, 220, 277.18, 329.63];
  notes.forEach((freq, i) => {
    const osc = audio!.createOscillator();
    osc.type = "sine";
    osc.frequency.value = freq;
    const gain = audio!.createGain();
    const level = 0.045 / (1 + i * 0.5);
    gain.gain.value = level * 0.6;
    const lfo = audio!.createOscillator();
    lfo.frequency.value = 0.04 + i * 0.013;
    const depth = audio!.createGain();
    depth.gain.value = level * 0.4;
    lfo.connect(depth).connect(gain.gain);
    osc.connect(gain).connect(filter);
    osc.start();
    lfo.start();
  });
}

function fadeTo(value: number) {
  if (!audio || !master) return;
  const now = audio.currentTime;
  master.gain.cancelScheduledValues(now);
  // Exponential approach from the current value: no clicks or jumps.
  master.gain.setTargetAtTime(value, now, 0.4);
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
  // Softer attack (60ms) and a smooth exponential tail avoid the click
  // a sharp onset makes on small speakers.
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.035, now + 0.06);
  gain.gain.setTargetAtTime(0.0001, now + 0.08, 0.5);
  osc.connect(gain).connect(master);
  osc.start(now);
  osc.stop(now + 3.2);
  osc.onended = () => {
    osc.disconnect();
    gain.disconnect();
  };
}
