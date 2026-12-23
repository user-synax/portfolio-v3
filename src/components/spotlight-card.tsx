/**
 * Featured-project cards for the home "Now building" section — deliberately
 * simple text cards: status eyebrow, Fraunces name linking out, tagline,
 * explicit Visit site / GitHub links, and a case-study link. All three
 * projects come from src/lib/projects.ts so the home page can't drift.
 */

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { projects, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

export function SpotlightSection() {
  return (
    <section
      id="projects"
      aria-label="Now building"
      className="mt-16 scroll-mt-24"
    >
      <div className="-mx-5 mb-4 flex items-center justify-between gap-4 border-y border-dashed border-border px-5 py-3">
        <h2 className="text-[1.0625rem] font-semibold tracking-tight text-foreground">
          Now building
        </h2>
        <Link
          href="/projects"
          className="underline-slide inline-flex items-center gap-1 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-accent"
        >
          All projects
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {projects.map((project, index) => (
          <SpotlightCard
            key={project.name}
            project={project}
            className={cn(
              index === projects.length - 1 &&
                projects.length % 2 === 1 &&
                "sm:col-span-2",
            )}
          />
        ))}
      </div>
    </section>
  );
}

function SpotlightCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const primary = project.site ?? project.repo;

  return (
    <article
      className={cn(
        "group flex flex-col gap-1.5 rounded-lg border border-border bg-surface p-5 transition-all duration-150 hover:-translate-y-px hover:border-accent/35",
        className,
      )}
    >
      <span className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-accent">
        {project.status ?? project.tags[0]}
      </span>
      <h3 className="font-display text-[1.0625rem] font-semibold tracking-tight">
        {primary ? (
          <a
            href={primary}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name} — open ${project.site ? "site" : "repo"}`}
            className="inline-flex items-center gap-1 rounded-sm transition-colors duration-150 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:outline-none"
          >
            {project.name}
            <ArrowUpRight
              className="size-4 text-faint transition-colors duration-150 group-hover:text-accent"
              aria-hidden="true"
            />
          </a>
        ) : (
          project.name
        )}
      </h3>
      <p className="text-[0.8125rem] leading-relaxed text-muted-foreground">
        {project.tagline}
      </p>
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-3">
        {project.site && (
          <a
            href={project.site}
            target="_blank"
            rel="noreferrer"
            className="underline-slide inline-flex items-center gap-1 text-[0.8125rem] text-foreground transition-colors duration-150 hover:text-accent"
          >
            Visit site
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        )}
        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="underline-slide inline-flex items-center gap-1 text-[0.8125rem] text-foreground transition-colors duration-150 hover:text-accent"
          >
            GitHub
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        )}
        <Link
          href={`/projects/${project.slug}`}
          className="underline-slide ml-auto inline-flex items-center gap-1 text-[0.8125rem] text-muted-foreground transition-colors duration-150 hover:text-accent"
        >
          Case study
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
