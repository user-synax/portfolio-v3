import type { Metadata } from "next";
import { Mail, MessageCircle } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { Reveal, RevealLine } from "@/components/reveal";
import { SocialLinks } from "@/components/social-links";
import { ogImage, ogImageUrl, pageAlternates } from "@/lib/metadata";
import { breadcrumbJsonLd, PERSON_ID } from "@/lib/schema";
import {
  absoluteUrl,
  EMAIL_URL,
  OWNER,
  SITE_URL,
  WHATSAPP_URL,
} from "@/lib/site";

const DESCRIPTION =
  "Get in touch with Ayush Choudhary — WhatsApp, email or the contact form. Open to freelance full-stack web and Android projects, plus full-stack roles in India / Delhi-NCR.";
const PAGE_URL = absoluteUrl("/contact");
const OG = {
  eyebrow: "Say hello",
  title: "Contact",
  subtitle: "Tell me what you're building — WhatsApp, email or the form.",
};
const OG_IMAGE = ogImage(OG);

export const metadata: Metadata = {
  title: "Contact",
  description: DESCRIPTION,
  alternates: pageAlternates(PAGE_URL),
  openGraph: {
    title: "Contact — Ayush Choudhary",
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "synax.me",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact — Ayush Choudhary",
    description: DESCRIPTION,
    images: [ogImageUrl(OG)],
  },
};

const JSON_LD = [
  breadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Contact", url: PAGE_URL },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${PAGE_URL}#page`,
    url: PAGE_URL,
    name: "Contact Ayush Choudhary",
    description: DESCRIPTION,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": PERSON_ID },
    mainEntity: { "@id": PERSON_ID },
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-[640px] lg:max-w-[720px] px-5 pb-24 pt-16 sm:pt-20">
      <JsonLd data={JSON_LD} />
      <Reveal className="flex flex-col gap-3">
        <RevealLine
          as="p"
          index={1}
          className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-accent"
        >
          Say hello
        </RevealLine>
        <RevealLine
          as="h1"
          index={2}
          className="font-display text-[1.75rem] font-medium leading-[1.15] tracking-tight"
        >
          Contact
        </RevealLine>
        <RevealLine
          as="p"
          index={3}
          className="max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted-foreground"
        >
          Open to freelance projects, contract work and full-stack roles —
          especially around India / Delhi-NCR. WhatsApp is the fastest way to
          reach me, or drop a message below.
        </RevealLine>
      </Reveal>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          aria-label={`WhatsApp ${OWNER.phoneDisplay} — book a call`}
          className="group flex items-center gap-3 rounded-lg border border-border bg-surface p-4 transition-all duration-150 hover:-translate-y-px hover:border-accent/35 focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:outline-none"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-raised text-zinc-200 transition-colors duration-150 group-hover:text-accent">
            <MessageCircle className="size-5" aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="text-sm font-medium text-foreground">
              WhatsApp · Book a call
            </span>
            <span className="font-mono text-[0.75rem] text-muted-foreground">
              {OWNER.phoneDisplay}
            </span>
          </span>
        </a>
        <a
          href={EMAIL_URL}
          aria-label={`Email ${OWNER.email}`}
          className="group flex items-center gap-3 rounded-lg border border-border bg-surface p-4 transition-all duration-150 hover:-translate-y-px hover:border-accent/35 focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:outline-none"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-raised text-zinc-200 transition-colors duration-150 group-hover:text-accent">
            <Mail className="size-5" aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="text-sm font-medium text-foreground">Email</span>
            <span className="truncate font-mono text-[0.75rem] text-muted-foreground">
              {OWNER.email}
            </span>
          </span>
        </a>
      </div>

      <ContactForm />

      <div className="mt-10 flex flex-col gap-3">
        <h2 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
          Elsewhere
        </h2>
        <SocialLinks />
      </div>
    </div>
  );
}
