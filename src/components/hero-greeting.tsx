"use client";

import { useEffect, useState } from "react";

/**
 * Time-based hero greeting in the visitor's local time. Starts as
 * "Good morning!" so server and first client render match; the effect
 * swaps in the right greeting after mount (no hydration mismatch).
 */
export function HeroGreeting() {
  const [text, setText] = useState("Good morning!");

  useEffect(() => {
    const hour = new Date().getHours();
    setText(hour < 12 ? "Good morning!" : hour < 17 ? "Good afternoon!" : "Good evening!");
  }, []);

  return (
    <p className="font-display text-[1.75rem] leading-tight font-medium text-foreground italic">
      {text}
    </p>
  );
}
