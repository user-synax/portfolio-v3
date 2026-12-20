/**
 * "Stack" section for the home page — numbered group rows separated by
 * dashed hairlines: a mono index + group label in the left column, and
 * dashed chips (colorful 20px logo + always-visible name) on the right,
 * wrapping as needed. Same layout on every screen size; only the label
 * column widens above `sm`.
 *
 * One typed config array drives every group and chip. Logos come from
 * skillicons.dev by slug; `src` overrides that for brands skillicons lacks
 * (simpleicons CDN, white-forced where the mark is black) — see design.md.
 * Hover/focus lifts the chip 1px and reveals a name + note tooltip.
 * Pure CSS, so this stays a server component with zero client JS.
 */

import { cn } from "@/lib/utils";

type StackItem = {
  name: string;
  /** skillicons.dev slug — or the simpleicons slug when `src` is set. */
  icon: string;
  /** Full icon URL override (brands skillicons.dev does not carry). */
  src?: string;
  /** Day-to-day tools — slightly brighter border and text. */
  primary?: boolean;
  /** One-line note revealed on hover / focus. */
  note: string;
};

type StackGroup = {
  label: string;
  items: StackItem[];
};

const STACK_GROUPS: StackGroup[] = [
  {
    label: "Language",
    items: [
      { name: "TypeScript", icon: "ts", primary: true, note: "All app code, end to end" },
      { name: "JavaScript", icon: "js", note: "Core web language, everywhere" },
    ],
  },
  {
    label: "Frontend",
    items: [
      { name: "Next.js", icon: "nextjs", primary: true, note: "CampusZen, Codingo, this site" },
      { name: "React", icon: "react", note: "UI on every Next.js project" },
      { name: "Tailwind CSS", icon: "tailwind", primary: true, note: "Styling on every project" },
      {
        name: "shadcn/ui",
        icon: "shadcnui",
        src: "https://cdn.simpleicons.org/shadcnui/ffffff",
        note: "Components on this site",
      },
      {
        name: "TanStack",
        icon: "tanstack",
        src: "https://cdn.simpleicons.org/tanstack",
        note: "Query, table and router utilities",
      },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "Node.js", icon: "nodejs", primary: true, note: "APIs and build tooling" },
      { name: "Bun", icon: "bun", note: "Codingo's runtime and tooling" },
      { name: "Go", icon: "go", note: "Backend services and CLIs" },
      { name: "Express", icon: "express", note: "REST APIs on full-stack apps" },
      {
        name: "tRPC",
        icon: "trpc",
        src: "https://cdn.simpleicons.org/trpc",
        note: "Type-safe APIs over TypeScript",
      },
      {
        name: "Prisma",
        icon: "prisma",
        note: "Type-safe database client",
      },
      {
        name: "better-auth",
        icon: "betterauth",
        src: "https://cdn.simpleicons.org/betterauth",
        note: "Authentication for TS apps",
      },
    ],
  },
  {
    label: "Database",
    items: [
      { name: "PostgreSQL", icon: "postgresql", primary: true, note: "Primary relational data store" },
      { name: "MongoDB", icon: "mongodb", note: "Codingo's document store" },
    ],
  },
  {
    label: "Infra",
    items: [
      { name: "Docker", icon: "docker", note: "Containerized local services" },
      { name: "Vercel", icon: "vercel", note: "Web app deploys and previews" },
      { name: "Azure", icon: "azure", note: "Cloud services and hosting" },
    ],
  },
  {
    label: "Workflow & AI",
    items: [
      { name: "Git", icon: "git", note: "Every project, every day" },
      { name: "GitHub", icon: "github", note: "Source, CI and profile stats" },
      { name: "Linux", icon: "linux", note: "My everyday dev environment" },
      { name: "Figma", icon: "figma", note: "Layouts before I write JSX" },
      {
        name: "Cursor",
        icon: "cursor",
        src: "https://cdn.simpleicons.org/cursor/ffffff",
        note: "AI pair-programming editor",
      },
      {
        name: "Claude",
        icon: "claude",
        src: "https://cdn.simpleicons.org/claude",
        note: "AI coding assistant",
      },
      {
        name: "AI SDK",
        icon: "aisdk",
        src: "https://cdn.simpleicons.org/aisdk/ffffff",
        note: "Vercel's AI toolkit",
      },
    ],
  },
];

export function StackSection() {
  return (
    <section aria-label="Tech stack" className="mt-16">
      <div className="-mx-5 mb-4 border-y border-dashed border-border px-5 py-3">
        <h2 className="text-[1.0625rem] font-semibold tracking-tight text-foreground">Stack</h2>
      </div>
      <div>
        {STACK_GROUPS.map((group, index) => (
          <div
            key={group.label}
            className="grid grid-cols-[5.75rem_1fr] items-start gap-4 border-b border-dashed border-border py-4 sm:grid-cols-[9rem_1fr] sm:py-5 lg:grid-cols-[11rem_1fr]"
          >
            <p className="text-[0.8125rem] leading-snug text-zinc-300">
              <span className="mr-1.5 font-mono text-[0.6875rem] text-faint">
                {String(index + 1).padStart(2, "0")}
              </span>
              {group.label}
            </p>
            <ul className="flex flex-wrap gap-2">
              {group.items.map(({ name, icon, src, primary, note }) => {
                const noteId = `stack-note-${icon}`;
                return (
                  <li key={icon} className="group relative flex h-9 items-center">
                    <button
                      type="button"
                      aria-describedby={noteId}
                      className={cn(
                        "inline-flex h-9 items-center gap-2 rounded-lg border border-dashed bg-surface px-3",
                        "text-zinc-300 transition-all duration-150 ease-out",
                        "hover:-translate-y-px hover:border-accent/35 hover:text-foreground",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                        "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                        primary ? "border-white/25 text-foreground" : "border-border",
                      )}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src ?? `https://skillicons.dev/icons?i=${icon}`}
                        alt={`${name} logo`}
                        width={20}
                        height={20}
                        loading="lazy"
                        className="size-5 shrink-0"
                      />
                      <span className="text-[0.8125rem] whitespace-nowrap">{name}</span>
                    </button>
                    <span
                      id={noteId}
                      role="tooltip"
                      className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-max max-w-[min(14rem,80vw)] -translate-x-1/2 rounded-md border border-border bg-raised px-2 py-1 text-left font-mono text-[0.6875rem] leading-snug text-muted-foreground opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none"
                    >
                      <span className="font-medium text-foreground">{name}</span> · {note}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
