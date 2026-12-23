import type { ElementType } from "react";

import { cn } from "@/lib/utils";

/**
 * Staggered entrance for stacked top-of-page content — progressive, CSS-only
 * (see .t-stagger-line in globals.css). Copy is visible by default and the
 * entrance runs without waiting for hydration, so slow/failed JS can never
 * leave lines hidden. Replays on every route change because pages remount
 * inside the page transition. Reduced-motion users get an instant reveal.
 */
export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("t-stagger", className)}>{children}</div>;
}

/**
 * One staggered line. `index` is its position in the stack (1-based) — the
 * per-line delay class is derived from it. Keep stacks to ≤ 6 lines so the
 * last line doesn't feel late (stagger total under ~300ms).
 */
export function RevealLine({
  as,
  index = 1,
  className = "",
  children,
}: {
  as?: ElementType;
  index?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const Tag = as ?? "div";
  const delay = Math.min(Math.max(index, 1), 6);
  return (
    <Tag className={cn("t-stagger-line", `t-stagger-line--${delay}`, className)}>
      {children}
    </Tag>
  );
}
