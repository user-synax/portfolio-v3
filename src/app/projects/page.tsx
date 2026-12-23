import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { Reveal, RevealLine } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { ogImage, ogImageUrl, pageAlternates } from "@/lib/metadata";
import { absoluteUrl, SITE_URL } from "@/lib/site";
import { PERSON_ID, breadcrumbJsonLd } from "@/lib/schema";
import { projects, type Project } from "@/lib/projects";

/**
 * Description built from the data itself so the copy can never drift out of
 * sync with src/lib/projects.ts again (it previously advertised a project
 * that isn't on the page).
 */
const projectNames = projects.map((p) => p.name);
const projectList =
  projectNames.length > 1
    ? `${projectNames.slice(0, -1).join(", ")}, and ${projectNames[projectNames.length - 1]}`
    : projectNames.join("");
const DESCRIPTION = `What Ayush Choudhary is shipping: ${projectList} — the stack and story behind each one.`;
const PAGE_URL = absoluteUrl("/projects");
const OG = {
  eyebrow: "Work & side projects",
  title: "Projects",
  subtitle: DESCRIPTION,
};
const OG_IMAGE = ogImage(OG);

export const metadata: Metadata = {
  title: "Projects",
  description: DESCRIPTION,
  alternates: pageAlternates(PAGE_URL),
  openGraph: {
    title: "Projects — Ayush Choudhary",
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "synax.me",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects — Ayush Choudhary",
    description: DESCRIPTION,
    images: [ogImageUrl(OG)],
  },
};

const JSON_LD = [
  breadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Projects", url: PAGE_URL },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${PAGE_URL}#page`,
    url: PAGE_URL,
    name: "Projects — Ayush Choudhary",
    description: DESCRIPTION,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.name,
        url: absoluteUrl(`/projects/${project.slug}`),
      })),
    },
  },
];

function ProjectLinks({ project }: { project: Project }) {
  if (!project.site && !project.repo) {
    return (
      <p className="mt-1 text-[0.8125rem] text-faint">
        Repo private — coming soon
      </p>
    );
  }

  return (
    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
      {project.site && (
        <a
          href={project.site}
          target="_blank"
          rel="noreferrer"
          className="underline-slide inline-flex items-center gap-1 text-sm text-accent"
        >
          Visit site
          <ArrowUpRight className="size-3.5" />
        </a>
      )}
      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className="underline-slide inline-flex items-center gap-1 text-sm text-accent"
        >
          GitHub
          <ArrowUpRight className="size-3.5" />
        </a>
      )}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <div className="mx-auto w-full max-w-[640px] lg:max-w-[720px] px-5 pb-24 pt-16 sm:pt-20">
      <JsonLd data={JSON_LD} />
      <Reveal className="flex flex-col gap-3">
        <RevealLine
          as="p"
          index={1}
          className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-accent"
        >
          Work & side projects
        </RevealLine>
        <RevealLine
          as="h1"
          index={2}
          className="font-display text-[1.75rem] font-medium leading-[1.15] tracking-tight"
        >
          Projects
        </RevealLine>
        <RevealLine
          as="p"
          index={3}
          className="max-w-[55ch] text-[0.9375rem] leading-relaxed text-muted-foreground"
        >
          What I&apos;m shipping — no invented metrics, just the stack and
          the story behind each one.
        </RevealLine>
      </Reveal>

      <div className="mt-10 overflow-hidden rounded-lg border border-border bg-surface">
        {projects.map((project, i) => (
          <article
            key={project.name}
            className={`flex flex-col gap-2 p-6 transition-colors duration-150 hover:bg-raised/60 ${
              i > 0 ? "border-t border-border" : ""
            }`}
          >
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-[1.0625rem] font-semibold tracking-tight">
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-colors duration-150 hover:text-accent"
                >
                  {project.name}
                </Link>
              </h2>
              <span className="font-mono text-[0.6875rem] text-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <p className="text-[0.8125rem] text-muted-foreground">
              {project.tagline}
            </p>
            <p className="text-[0.8125rem] leading-relaxed text-foreground/80">
              {project.description}
            </p>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="border-border/60 font-mono text-[0.6875rem] font-medium normal-case tracking-normal"
                >
                  {tag}
                </Badge>
              ))}
            </div>
            <ProjectLinks project={project} />
          </article>
        ))}
      </div>

      <p className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem] text-muted-foreground">
        Need a build like one of these?
        <Link
          href="/services"
          className="underline-slide inline-flex items-center gap-1 text-accent"
        >
          See services &amp; pricing
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </p>
    </div>
  );
}
