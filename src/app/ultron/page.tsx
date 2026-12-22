import type { Metadata } from "next";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import { UltronHero } from "@/components/ultron-hero";
import { pageAlternates } from "@/lib/metadata";
import {
  getUltronMissions,
  missionSlug,
  STATUS_DOT,
  shortDate,
  type UltronMission,
} from "@/lib/ultron";

/**
 * /ultron — 52 weekly micro-project missions for 2027. Full-viewport
 * animated hero (UltronHero) over quarter-grouped mission rows in the
 * Stack numbered-row style; every row links to its detail page.
 * Data is live from Notion via getUltronMissions() (hourly revalidate)
 * with a bundled snapshot as fallback. All fields are public.
 */

const PHASES = [
  { id: "Q1", title: "Q1 — Foundations", weeks: "Weeks 01–13" },
  { id: "Q2", title: "Q2 — Applied engineering", weeks: "Weeks 14–26" },
  { id: "Q3", title: "Q3 — Advanced engineering", weeks: "Weeks 27–39" },
  { id: "Q4", title: "Q4 — Production engineering", weeks: "Weeks 40–52" },
] as const;

const DESCRIPTION =
  "Ultron: 52 micro-projects in 52 weeks through 2027 — system design, application security, DSA, development and AI, one seven-day mission at a time.";

export const metadata: Metadata = {
  title: "Ultron — 52 micro-projects for 2027",
  description: DESCRIPTION,
  alternates: pageAlternates("https://synax.me/ultron"),
  openGraph: {
    title: "Ultron — 52 micro-projects for 2027 — Ayush",
    description: DESCRIPTION,
    url: "https://synax.me/ultron",
    siteName: "synax.me",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ayush — Full-stack developer building and securing web apps",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ultron — 52 micro-projects for 2027 — Ayush",
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

function MissionRow({ mission }: { mission: UltronMission }) {
  const splitAt = mission.project.indexOf(" · ");
  const code = splitAt > 0 ? mission.project.slice(0, splitAt) : "";
  const name = splitAt > 0 ? mission.project.slice(splitAt + 3) : mission.project;
  const range = `${shortDate(mission.start, false)} – ${shortDate(mission.deadline, true)}`;

  return (
    <div className="group grid grid-cols-[5.75rem_1fr] items-start gap-4 border-b border-dashed border-border py-4 sm:grid-cols-[9rem_1fr] sm:py-5 lg:grid-cols-[11rem_1fr]">
      <p className="text-[0.8125rem] leading-snug text-zinc-300">
        <span className="mr-1.5 font-mono text-[0.6875rem] text-faint">
          {String(mission.week).padStart(2, "0")}
        </span>
        {mission.discipline}
      </p>
      <div className="min-w-0">
        <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          {code && (
            <span className="font-mono text-[0.6875rem] tracking-[0.08em] text-faint">{code}</span>
          )}
          <Link
            href={`/ultron/${missionSlug(mission)}`}
            className="font-display text-[1.0625rem] leading-snug font-semibold tracking-tight transition-colors duration-150 group-hover:text-accent focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:outline-none"
          >
            {name}
          </Link>
          {mission.priority === "Flagship" && (
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.625rem] tracking-[0.16em] text-accent uppercase">
              <span aria-hidden="true" className="size-1.5 bg-accent" />
              Flagship
            </span>
          )}
        </h3>
        {mission.build && (
          <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted-foreground">
            {mission.build}
          </p>
        )}
        {mission.coreConcepts && (
          <p className="mt-1 text-[0.8125rem] leading-relaxed text-faint">
            {mission.coreConcepts}
          </p>
        )}
        <p className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[0.6875rem] tracking-[0.08em] text-faint uppercase">
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${STATUS_DOT[mission.status] ?? "bg-faint"}`}
            />
            {mission.status || "Not started"}
          </span>
          <span aria-hidden="true">·</span>
          <span>{mission.difficulty}</span>
          {range.trim() !== "–" && (
            <>
              <span aria-hidden="true">·</span>
              <span>{range}</span>
            </>
          )}
          {mission.targetHours > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                {mission.actualHours > 0 ? `${mission.actualHours}/` : ""}
                {mission.targetHours}h
              </span>
            </>
          )}
          {mission.progress > 0 && (
            <span className="inline-flex items-center gap-2 normal-case">
              <span className="inline-block h-0.5 w-16 bg-raised" aria-hidden="true">
                <span
                  className="block h-full bg-accent"
                  style={{ width: `${Math.min(mission.progress, 100)}%` }}
                />
              </span>
              {mission.progress}%
            </span>
          )}
        </p>
        {(mission.githubUrl || mission.demoUrl || mission.caseStudyUrl) && (
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {mission.githubUrl && (
              <a
                href={mission.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="underline-slide inline-flex items-center gap-1 text-[0.8125rem] text-accent transition-colors duration-150 hover:text-accent-hover"
              >
                GitHub
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            )}
            {mission.demoUrl && (
              <a
                href={mission.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="underline-slide inline-flex items-center gap-1 text-[0.8125rem] text-accent transition-colors duration-150 hover:text-accent-hover"
              >
                Live demo
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            )}
            {mission.caseStudyUrl && (
              <a
                href={mission.caseStudyUrl}
                target="_blank"
                rel="noreferrer"
                className="underline-slide inline-flex items-center gap-1 text-[0.8125rem] text-accent transition-colors duration-150 hover:text-accent-hover"
              >
                Case study
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default async function UltronPage() {
  const missions = await getUltronMissions();
  const shipped = missions.filter((m) => m.status === "Shipped").length;
  const flagships = missions.filter((m) => m.priority === "Flagship").length;
  const targetHours = missions.reduce((sum, m) => sum + (m.targetHours || 0), 0);

  return (
    <div className="mx-auto w-full max-w-[640px] lg:max-w-[720px] px-5 pb-24">
      <UltronHero
        total={missions.length}
        shipped={shipped}
        flagships={flagships}
        targetHours={targetHours}
      />

      <div id="missions" className="scroll-mt-20">
        {PHASES.map((phase) => {
          const rows = missions.filter((m) => m.phase === phase.id);
          if (rows.length === 0) return null;
          return (
            <section key={phase.id} aria-label={phase.title} className="mt-12">
              <div className="-mx-5 mb-4 flex items-baseline justify-between gap-4 border-y border-dashed border-border px-5 py-3">
                <h2 className="text-[1.0625rem] font-semibold tracking-tight text-foreground">
                  {phase.title}
                </h2>
                <span className="font-mono text-[0.6875rem] tracking-[0.16em] text-faint uppercase">
                  {phase.weeks}
                </span>
              </div>
              <div>
                {rows.map((mission) => (
                  <MissionRow key={mission.week} mission={mission} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <p className="mt-10 text-[0.8125rem] leading-relaxed text-faint">
        Status syncs from my mission log in Notion. Weeks run Friday–Thursday;
        the year closes with a retrospective on 31 December 2027.
      </p>
    </div>
  );
}
