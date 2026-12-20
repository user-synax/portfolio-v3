"use client";

import { useReducedMotion } from "motion/react";

import { DiaText } from "@/components/ui/dia-text";

// Each role carries its own full stop: the next thing on the line is the
// fixed-width sweep box itself, so punctuation after the span would float.
const ROLES: string[] = [
  "Full-stack developer.",
  "Bug whisperer.",
  "TypeScript therapist.",
  "Coffee-to-code compiler.",
];

const SWEEP_COLORS: string[] = [
  "var(--accent)",
  "var(--accent-hover)",
  "var(--muted)",
];

/**
 * Rotating role phrase for the hero bio (design.md → Profile header).
 * DiaText sweeps a gradient band across the phrase and loops through the
 * list; colors stay inside the existing accent/muted tokens and the text
 * settles into --foreground, so the accent stays a seasoning.
 *
 * Rendered at the END of the bio sentence ("...as a <role>."): the sweep
 * needs a fixed-width, nowrap box, and its spare width is only invisible
 * when nothing follows it on the line. That keeps the sentence stable
 * between roles on wide screens and lets it wrap naturally on narrow ones.
 * Reduced-motion users get an instant settle, no loop.
 */
export function HeroRole() {
  const reduce = useReducedMotion();

  return (
    <DiaText
      text={ROLES}
      colors={SWEEP_COLORS}
      textColor="var(--foreground)"
      duration={reduce ? 0 : 1.2}
      repeat={!reduce}
      repeatDelay={2.4}
      fixedWidth
      // DiaText's box defaults to align-bottom / leading-100% / overflow-hidden
      // (inline-block baseline = bottom edge) and nudges its content up 2px,
      // which parks the role ~3px below the bio's text baseline. Restore a
      // real baseline via `align-baseline` + `overflow-visible!`, inherit the
      // paragraph's line-height, and cancel the built-in -2px nudge.
      className="relative top-[2px] align-baseline leading-[inherit] overflow-visible!"
    />
  );
}
