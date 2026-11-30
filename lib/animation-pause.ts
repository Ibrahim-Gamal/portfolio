// The "pause animation" choice for the case study screen wall (shared by any
// case study that has one), remembered between visits. The Home logos marquee
// does not use it.
//
// This is a tiny store outside React. useSyncExternalStore is React's way to
// read such a store: every component using the hook re-renders when the value
// changes, so all pause buttons stay in step. The server (and the first
// render in the browser) always says "playing"; the saved choice is applied
// right after.
import { useSyncExternalStore } from "react";

const KEY = "animations-paused";

// null = not read from localStorage yet
let paused: boolean | null = null;
const listeners = new Set<() => void>();

function read() {
  if (paused === null) {
    // localStorage can throw (blocked storage, some private modes)
    try {
      paused = window.localStorage.getItem(KEY) === "true";
    } catch {
      paused = false;
    }
  }
  return paused;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // The choice changed in another tab
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY && event.key !== null) return;
    paused = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function setAnimationsPaused(value: boolean) {
  paused = value;
  try {
    window.localStorage.setItem(KEY, String(value));
  } catch {
    // Not saved, but it still works until the page is closed
  }
  listeners.forEach((listener) => listener());
}

export function useAnimationsPaused() {
  return useSyncExternalStore(subscribe, read, () => false);
}
