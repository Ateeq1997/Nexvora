/**
 * Shared state between the home "experience" (scenes) and the site header,
 * which shows Pause / Skip while the scenes are playing and hides itself
 * during the intro screen.
 */

export type ExperiencePhase = "none" | "intro" | "film";

type ExperienceState = {
  phase: ExperiencePhase;
  paused: boolean;
  finished: boolean;
};

type Controls = {
  togglePause: () => void;
  skip: () => void;
};

let state: ExperienceState = { phase: "none", paused: false, finished: false };
let controls: Controls | null = null;
const listeners = new Set<() => void>();
const SERVER_STATE: ExperienceState = { phase: "none", paused: false, finished: false };

export function setExperience(next: Partial<ExperienceState>) {
  state = { ...state, ...next };
  for (const listener of listeners) listener();
}

export function registerControls(next: Controls | null) {
  controls = next;
}

export const experienceControls = () => controls;
export const getExperience = () => state;
export const getServerExperience = () => SERVER_STATE;

export function subscribeExperience(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Open the Apply questionnaire from anywhere. */
export const OPEN_APPLY_EVENT = "maxnet:open-apply";

export function openApply() {
  window.dispatchEvent(new Event(OPEN_APPLY_EVENT));
}
