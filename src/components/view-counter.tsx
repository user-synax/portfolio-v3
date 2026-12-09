"use client";

import { useEffect, useRef, useState } from "react";

/**
 * "Portfolio views · N" line. The server passes the (ISR-cached) total as
 * `initialViews`; renders nothing when it's null (counter not configured).
 *
 * Home page only (`ping`): fires one POST /api/views on mount so this visit
 * counts, then broadcasts the fresh total so the footer instance — which
 * never increments — shows the same number instead of the cached one.
 */
export function ViewCounter({
  initialViews,
  ping = false,
  className,
}: {
  initialViews: number | null;
  ping?: boolean;
  className?: string;
}) {
  const [views, setViews] = useState(initialViews);
  const pinged = useRef(false);

  useEffect(() => {
    if (ping) {
      if (pinged.current) return;
      pinged.current = true;
      fetch("/api/views", { method: "POST" })
        .then((res) => res.json())
        .then((body: { views: unknown }) => {
          if (typeof body.views === "number") {
            setViews(body.views);
            window.dispatchEvent(
              new CustomEvent<number>("portfolio-views", { detail: body.views }),
            );
          }
        })
        .catch(() => {
          // Counter is decoration — a failed ping must never surface an error.
        });
    } else {
      const onViews = (event: Event) =>
        setViews((event as CustomEvent<number>).detail);
      window.addEventListener("portfolio-views", onViews);
      return () => window.removeEventListener("portfolio-views", onViews);
    }
  }, [ping]);

  if (views === null) return null;

  return (
    <span
      className={`font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint ${className ?? ""}`}
    >
      Portfolio views · {views.toLocaleString("en-US")}
    </span>
  );
}
