import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { Reveal, RevealLine } from "@/components/reveal";
import { SocialLinks } from "@/components/social-links";
import { buttonVariants } from "@/components/ui/button";
import { ogImage, ogImageUrl, pageAlternates } from "@/lib/metadata";
import { breadcrumbJsonLd, PERSON_ID } from "@/lib/schema";
import { absoluteUrl, OWNER, SITE_URL, WHATSAPP_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

const DESCRIPTION =
  "Ayush Choudhary is a self-taught full-stack web and Android developer in New Delhi, building secure realtime web apps. Full-stack teacher intern at FCIT (2026); Diploma in Information Technology.";
const PAGE_URL = absoluteUrl("/about");
const OG = {
  eyebrow: "About",
  title: "Ayush Choudhary",
  subtitle:
    "Full-stack web & Android developer in New Delhi — building and securing realtime web apps.",
};
const OG_IMAGE = ogImage(OG);

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTION,
  alternates: pageAlternates(PAGE_URL),
  openGraph: {
    title: "About — Ayush Choudhary",
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "synax.me",
    type: "profile",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "About — Ayush Choudhary",
    description: DESCRIPTION,
    images: [ogImageUrl(OG)],
  },
};

const JSON_LD = [
  breadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "About", url: PAGE_URL },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${PAGE_URL}#page`,
    url: PAGE_URL,
    name: "About Ayush Choudhary",
    description: DESCRIPTION,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: { "@id": PERSON_ID },
    about: { "@id": PERSON_ID },
  },
];

const FACTS: Array<{ label: string; value: ReactNode }> = [
  { label: "Based in", value: "New Delhi, India" },
  {
    label: "Role",
    value: "Full-stack web & Android developer — self-taught, building in public.",
  },
  {
    label: "Focus",
    value:
      "Full-stack web apps, realtime systems (chat, voice, presence), application security and system design.",
  },
  {
    label: "Credentials",
    value:
      "Full-stack teacher internship at FCIT (2026) · Diploma in Information Technology.",
  },
  {
    label: "Tools",
    value:
      "Next.js, React, TypeScript, Node.js, Express, Bun, Go, PostgreSQL, MongoDB, Tailwind CSS, Docker, Git and Linux.",
  },
  {
    label: "Now",
    value: (
      <>
        Shipping{" "}
        <a
          href="https://campuszen.tech"
          target="_blank"
          rel="noreferrer"
          className="underline-slide text-accent"
        >
          CampusZen
        </a>
        ,{" "}
        <a
          href="https://kivo.usersynax.dev"
          target="_blank"
          rel="noreferrer"
          className="underline-slide text-accent"
        >
          Kivo
        </a>{" "}
        and{" "}
        <a
          href="https://codingo.synax.me"
          target="_blank"
          rel="noreferrer"
          className="underline-slide text-accent"
        >
          Codingo
        </a>
        ; open to freelance projects.
      </>
    ),
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-[640px] lg:max-w-[720px] px-5 pb-24 pt-16 sm:pt-20">
      <JsonLd data={JSON_LD} />
      <Reveal className="flex flex-col gap-3">
        <RevealLine
          as="p"
          index={1}
          className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-accent"
        >
          About
        </RevealLine>
        <RevealLine
          as="h1"
          index={2}
          className="font-display text-[1.75rem] font-medium leading-[1.15] tracking-tight"
        >
          Ayush Choudhary
        </RevealLine>
        <RevealLine
          as="p"
          index={3}
          className="max-w-[54ch] text-[0.9375rem] leading-relaxed text-muted-foreground"
        >
          Full-stack web &amp; Android developer in New Delhi — building secure
          web apps, realtime products and Android apps from rough idea to
          release.
        </RevealLine>
      </Reveal>

      <div className="mt-8 flex flex-wrap items-center gap-2.5">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "default", size: "lg" }))}
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          Book a call
        </a>
        <Link
          href="/services"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
        >
          Services &amp; pricing
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      <dl className="mt-10 border-y border-dashed border-border">
        {FACTS.map((fact, index) => (
          <div
            key={fact.label}
            className="grid grid-cols-[5.75rem_1fr] items-start gap-4 border-b border-dashed border-border py-4 last:border-b-0 sm:grid-cols-[9rem_1fr] lg:grid-cols-[11rem_1fr]"
          >
            <dt className="text-[0.8125rem] leading-snug text-muted-foreground">
              <span className="mr-1.5 font-mono text-[0.6875rem] text-faint">
                {String(index + 1).padStart(2, "0")}
              </span>
              {fact.label}
            </dt>
            <dd className="text-[0.875rem] leading-relaxed text-zinc-300">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 flex flex-col gap-4">
        <h2 className="font-display text-[1.0625rem] leading-[1.3] font-semibold tracking-tight">
          The short version
        </h2>
        <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">
          I&apos;m a self-taught full-stack web and Android developer based in
          Delhi, India. I focus on building and securing web applications —
          usually with Next.js, TypeScript and Node.js, with PostgreSQL or
          MongoDB underneath.
        </p>
        <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">
          My work sits around realtime systems, system design and application
          security: chat and voice features that stay in sync, auth flows that
          hold up, and apps that keep working when real people show up. I care
          about the whole path from the first rough idea to something people
          open every day.
        </p>
        <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">
          In 2026 I completed a full-stack teacher internship at FCIT —
          mentoring students and building practical projects — and I hold a
          Diploma in Information Technology.
        </p>
        <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">
          Right now I&apos;m shipping three products in public:{" "}
          <Link href="/projects/campuszen" className="underline-slide text-accent">
            CampusZen
          </Link>{" "}
          (a verified student social network, in soft launch),{" "}
          <Link href="/projects/kivo" className="underline-slide text-accent">
            Kivo
          </Link>{" "}
          (a customizable realtime chat platform, in beta) and{" "}
          <Link href="/projects/codingo" className="underline-slide text-accent">
            Codingo
          </Link>{" "}
          (a free, Duolingo-style way to learn programming, live).
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-3">
        <h2 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
          Find me online
        </h2>
        <SocialLinks />
        <p className="text-[0.8125rem] text-muted-foreground">
          Prefer email?{" "}
          <a
            href={`mailto:${OWNER.email}`}
            className="underline-slide text-accent"
          >
            {OWNER.email}
          </a>
        </p>
      </div>
    </div>
  );
}
