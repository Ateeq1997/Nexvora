/**
 * Tiny external store for the site-wide particle field.
 *
 * Any component can ask the field to draw a shape anchored to one of its own
 * elements. Requests stack: the most recent one wins, and when it is removed
 * (e.g. the Apply panel closes) the field morphs back to the one below.
 */
import type { ShapeName } from "@/components/field/shapes";

export type FieldRequest = {
  shape: ShapeName;
  /** Element whose box the shape is drawn into (tracked while scrolling). */
  el: HTMLElement | null;
};

type Entry = FieldRequest & { id: number };

let entries: Entry[] = [];
let nextId = 1;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

/** Push a shape request; returns a function that removes it again. */
export function pushField(request: FieldRequest): () => void {
  const id = nextId++;
  entries = [...entries, { ...request, id }];
  emit();
  return () => {
    entries = entries.filter((entry) => entry.id !== id);
    emit();
  };
}

export function currentField(): FieldRequest | null {
  return entries.at(-1) ?? null;
}

export function subscribeField(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Small, non-visual cue (a soft chime) when scenes change. */
export const FIELD_PING_EVENT = "maxnet:field-ping";
