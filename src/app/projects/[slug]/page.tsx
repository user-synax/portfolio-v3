import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { Reveal, RevealLine } from "@/components/reveal";
import { buttonVariants } from "@/components/ui/button";
import { renderMdx } from "@/lib/mdx";
import { ogImage, ogImageUrl, pageAlternates } from "@/lib/metadata";
import { getProject, projects } from "@/lib/projects";
import { breadcrumbJsonLd, PERSON_ID } from "@/lib/schema";
import { absoluteUrl, SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

/** Projects are known at build time, so every slug is pre-rendered. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

/**
 * Unknown slugs are rejected before the page runs, so Next serves a real
 * 404 instead of a streamed soft-404.
 */
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const url = absoluteUrl(`/projects/${project.slug}`);
  const description = project.tagline;
  const og = {
    eyebrow: project.status ?? "Case study",
    title: project.name,
    subtitle: description,
  };

  return {
    title: project.name,
    description,
    alternates: pageAlternates(url),
    openGraph: {
      title: `${project.name} — Ayush Choudhary`,
      description,
      url,
      siteName: "synax.me",
      type: "article",
      tags: project.tags,
      images: [ogImage(og)],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} — Ayush Choudhary`,
      description,
      images: [ogImageUrl(og)],
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const url = absoluteUrl(`/projects/${project.slug}`);
  const og = ogImage({
    eyebrow: project.status ?? "Case study",
    title: project.name,
    subtitle: project.tagline,
  });
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", url: SITE_URL },
      { name: "Projects", url: absoluteUrl("/projects") },
      { name: project.name, url },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "@id": `${url}#case-study`,
      name: `${project.name} — case study`,
      headline: project.tagline,
      description: project.description,
      url,
      creator: { "@id": PERSON_ID },
      isPartOf: { "@id": `${SITE_URL}/#website` },
      inLanguage: "en",
      image: og.url,
      about: {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: project.name,
        description: project.tagline,
        applicationCategory:
          project.slug === "codingo" ? "EducationalApplication" : "WebApplication",
        operatingSystem: "Web",
        author: { "@id": PERSON_ID },
        ...(project.site ? { url: project.site } : {}),
        ...(project.repo ? { sameAs: project.repo } : {}),
      },
    },
  ];

  const body = await renderMdx(project.content);

  return (
    <article className="mx-auto w-full max-w-[640px] lg:max-w-[720px] px-5 pb-24 pt-16 sm:pt-20">
      <JsonLd data={jsonLd} />
      <Reveal className="flex flex-col gap-3">
        <RevealLine
          as="p"
          index={1}
          className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-accent"
        >
          {project.status ?? "Case study"}
        </RevealLine>
        <RevealLine
          as="h1"
          index={2}
          className="font-display text-[1.75rem] font-medium leading-[1.15] tracking-tight"
        >
          {project.name}
        </RevealLine>
        <RevealLine
          as="p"
          index={3}
          className="max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted-foreground"
        >
          {project.tagline}
        </RevealLine>
        {project.tags.length > 0 && (
          <RevealLine index={4} className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border/60 bg-accent-soft px-2 py-0.5 font-mono text-[0.6875rem] font-medium text-accent"
              >
                {tag}
              </span>
            ))}
          </RevealLine>
        )}
        {(project.site || project.repo) && (
          <RevealLine
            index={5}
            className="flex flex-wrap items-center gap-x-4 gap-y-2"
          >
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
          </RevealLine>
        )}
        {project.embed ? (
          <RevealLine
            index={6}
            className="mt-2 overflow-hidden rounded-lg border border-border bg-surface"
          >
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
              <span className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-accent">
                Live demo · No signup needed
              </span>
              <a
                href={project.embed}
                target="_blank"
                rel="noreferrer"
                className="underline-slide inline-flex items-center gap-1 text-sm text-accent"
              >
                Open full screen
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
            {/* Framed live demo (public, no-auth route). Sandbox keeps the
                frame on a short leash; height fits one exercise screen
                (code editor included), taller content scrolls inside. */}
            <iframe
              src={project.embed}
              title={`${project.name} live demo lesson`}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-forms"
              className="block h-[720px] max-h-[85vh] w-full"
            />
          </RevealLine>
        ) : project.cover ? (
          <RevealLine
            index={6}
            className="mt-2 overflow-hidden rounded-lg border border-border bg-surface"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.cover}
              alt={`${project.name} preview`}
              width={800}
              height={450}
              className="aspect-[16/9] w-full object-cover"
            />
          </RevealLine>
        ) : null}
      </Reveal>

      <div className="mdx-prose mt-8">{body}</div>

      <aside className="mt-12 flex flex-col gap-4 rounded-lg border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-accent">
            Need something like this?
          </p>
          <p className="mt-2 max-w-[42ch] text-[0.9375rem] leading-relaxed text-muted-foreground">
            I take on freelance builds, realtime features and security
            hardening — scoped and priced upfront.
          </p>
        </div>
        <Link
          href="/services"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "shrink-0",
          )}
        >
          Services &amp; pricing
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </aside>

      <div className="mt-8 border-t border-border pt-6">
        <Link
          href="/projects"
          className="underline-slide inline-flex items-center gap-1.5 text-sm text-accent"
        >
          <ArrowLeft className="size-4" />
          All projects
        </Link>
      </div>
    </article>
  );
}
