import type { Metadata } from "next";
import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { GithubStatsSection } from "@/components/github-stats";
import { HeroContent } from "@/components/hero-content";
import { SocialsSection } from "@/components/socials-section";
import { SpotlightSection } from "@/components/spotlight-card";
import { StackSection } from "@/components/stack-section";
import { pageAlternates } from "@/lib/metadata";
import { getUltronMissions } from "@/lib/ultron";

export const metadata: Metadata = {
  title: {
    absolute: "Ayush — Full-stack developer in Delhi",
  },
  description:
    "Self-taught full-stack developer in Delhi building CampusZen and Kivo with Next.js, TypeScript and Tailwind.",
  alternates: pageAlternates("https://synax.me/"),
  openGraph: {
    title: "Ayush — Full-stack developer in Delhi",
    description:
      "Self-taught full-stack developer in Delhi building CampusZen and Kivo with Next.js, TypeScript and Tailwind.",
    url: "https://synax.me/",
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
    title: "Ayush — Full-stack developer in Delhi",
    description:
      "Self-taught full-stack developer in Delhi building CampusZen and Kivo with Next.js, TypeScript and Tailwind.",
    images: ["/og-image.png"],
  },
};

/** Ultron 2027 feature — large bordered block into /ultron, live counters. */
async function UltronTeaser() {
  const missions = await getUltronMissions();
  const shipped = missions.filter((m) => m.status === "Shipped").length;
  const flagships = missions.filter((m) => m.priority === "Flagship").length;

  return (
    <section aria-label="Ultron 2027" className="mt-16">
      <div className="-mx-5 mb-4 border-y border-dashed border-border px-5 py-3">
        <h2 className="text-[1.0625rem] font-semibold tracking-tight text-foreground">
          Ultron — 2027
        </h2>
      </div>
      <Link
        href="/ultron"
        className="group block rounded-lg border border-border bg-surface p-6 transition-all duration-150 hover:-translate-y-px hover:border-accent/35 focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:outline-none sm:p-8"
      >
        <p className="font-mono text-[0.6875rem] font-medium tracking-[0.16em] text-accent uppercase">
          52 micro-projects · 52 weeks
        </p>
        <p className="font-display mt-3 text-[1.75rem] leading-[1.15] font-medium tracking-tight transition-colors duration-150 group-hover:text-accent">
          Build. Break. Understand. Evolve.
        </p>
        <p className="mt-3 max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted-foreground">
          One seven-day engineering mission a week through 2027 — system
          design, application security, DSA, development and AI. Smallest
          working prototype first, then tests and a retrospective.
        </p>
        <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.6875rem] tracking-[0.16em] text-faint uppercase">
          <span>
            {shipped} / {missions.length} shipped
          </span>
          <span aria-hidden="true">·</span>
          <span>{flagships} flagships</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5 text-accent">
            Enter Ultron
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </span>
        </p>
      </Link>
    </section>
  );
}

export default async function HomePage() {
  return (
    <div className="mx-auto w-full max-w-[640px] lg:max-w-[720px] px-5 pb-24 pt-10 sm:pt-16">
      <HeroContent />

      <StackSection />

      <SocialsSection />

      <SpotlightSection />

      <UltronTeaser />

      <GithubStatsSection />
    </div>
  );
}