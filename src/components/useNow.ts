"use client";
// Shared "now" for the live clocks and the dateline. The server (and the prerendered HTML)
// gets null, so no build-time time is ever baked into a static page; the browser ticks
// every 10 seconds.
import { useSyncExternalStore } from "react";

const STEP = 10_000;
const subscribe = (cb: () => void) => {
  const id = window.setInterval(cb, STEP);
  return () => window.clearInterval(id);
};
const getSnapshot = () => Math.floor(Date.now() / STEP) * STEP;
const getServerSnapshot = () => null;

export function useNow(): Date | null {
  const t = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return t === null ? null : new Date(t);
}
