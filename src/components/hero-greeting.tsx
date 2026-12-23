"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

function getGreeting() {
  const hour = new Date().getHours();
  return hour < 12 ? "Good morning!" : hour < 17 ? "Good afternoon!" : "Good evening!";
}

const SERVER_GREETING = "Good morning!";

/**
 * Time-based hero greeting in the visitor's local time. Server snapshot and
 * hydration render "Good morning!"; React swaps in the visitor's greeting
 * right after mount (no hydration mismatch, no setState-in-effect).
 */
export function HeroGreeting() {
  const text = useSyncExternalStore(subscribe, getGreeting, () => SERVER_GREETING);

  return (
    <p className="font-display text-[1.75rem] leading-tight font-medium text-foreground italic">
      {text}
    </p>
  );
}
