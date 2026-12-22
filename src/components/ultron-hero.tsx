"use client";

/**
 * Ultron full-viewport hero — giant Fraunces wordmark, animated counters,
 * progress hairline, scroll cue. Counters run via rAF writing textContent
 * directly (no React state churn); prefers-reduced-motion snaps to final
 * values. All numbers come from the live mission data passed as props.
 */

import { useEffect, useRef } from "react";

import { ArrowDown } from "lucide-react";

import { Reveal, RevealLine } from "@/components/reveal";

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = `${value}${suffix}`;
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1000;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${Math.round(eased * value)}${suffix}`;
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export function UltronHero({
  total,
  shipped,
  flagships,
  targetHours,
}: {
  total: number;
  shipped: number;
  flagships: number;
  targetHours: number;
}) {
  const progress = total > 0 ? Math.round((shipped / total) * 100) : 0;

  const stats = [
    { value: total, suffix: "", label: "Missions" },
    { value: shipped, suffix: "", label: "Shipped" },
    { value: flagships, suffix: "", label: "Flagships" },
    { value: targetHours, suffix: "h", label: "Target hours" },
  ];

  return (
    <section
      aria-label="Ultron introduction"
      className="flex min-h-[calc(100svh-3.5rem)] flex-col"
    >
      <Reveal className="flex flex-1 flex-col justify-center gap-5 py-16">
        <RevealLine
          as="p"
          index={1}
          className="font-mono text-[0.6875rem] font-medium tracking-[0.2em] text-accent uppercase"
        >
          Ultron — 2027 challenge
        </RevealLine>
        <RevealLine
          as="p"
          index={2}
          className="font-display text-[clamp(3.75rem,15vw,7rem)] leading-[0.95] font-medium tracking-tight"
        >
          ULTRON
        </RevealLine>
        <RevealLine
          as="p"
          index={3}
          className="font-mono text-[0.75rem] tracking-[0.24em] text-muted-foreground uppercase"
        >
          Build<span className="text-accent">.</span> Break
          <span className="text-accent">.</span> Understand
          <span className="text-accent">.</span> Evolve
          <span className="text-accent">.</span>
        </RevealLine>
        <RevealLine index={4}>
          <p className="max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted-foreground">
            52 micro-projects in 52 weeks — one seven-day engineering mission
            every week of 2027, from rate limiting and auth labs to query
            engines and AI agents. Smallest working prototype first, then
            tests, benchmarks and a retrospective.
          </p>
          <dl className="mt-8 grid grid-cols-2 overflow-hidden rounded-lg border border-dashed border-border sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="border-b border-border px-4 py-4 [&:nth-child(odd)]:border-r sm:border-b-0 sm:[&:not(:last-child)]:border-r"
              >
                <dd className="font-display text-[1.75rem] leading-none font-medium">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="mt-2 font-mono text-[0.625rem] tracking-[0.16em] text-faint uppercase">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
          <div className="mt-6">
            <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-faint uppercase">
              {shipped} / {total} shipped
            </p>
            <div
              className="mt-3 h-0.5 w-full bg-raised"
              role="progressbar"
              aria-valuenow={shipped}
              aria-valuemin={0}
              aria-valuemax={total}
              aria-label={`${shipped} of ${total} missions shipped`}
            >
              <div
                className="ultron-progress h-full bg-accent"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </RevealLine>
      </Reveal>

      <RevealLine index={5} className="pb-6">
        <a
          href="#missions"
          className="group flex flex-col items-center gap-2 font-mono text-[0.625rem] tracking-[0.24em] text-faint uppercase transition-colors duration-150 hover:text-accent"
        >
          Scroll — the missions
          <ArrowDown
            className="size-4 animate-bounce motion-reduce:animate-none"
            aria-hidden="true"
          />
        </a>
      </RevealLine>
    </section>
  );
}
