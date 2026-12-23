import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgePercent,
  Check,
  Clock,
  Mail,
  MessageCircle,
} from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { Reveal, RevealLine } from "@/components/reveal";
import { buttonVariants } from "@/components/ui/button";
import { ogImage, ogImageUrl, pageAlternates } from "@/lib/metadata";
import { breadcrumbJsonLd, PERSON_ID } from "@/lib/schema";
import {
  absoluteUrl,
  EMAIL_URL,
  OWNER,
  SITE_URL,
  WHATSAPP_URL,
  whatsappUrl,
} from "@/lib/site";
import { cn } from "@/lib/utils";

type Deliverable = {
  title: string;
  detail: string;
};

type Service = {
  id: string;
  name: string;
  /** Standard starting price in INR; the live price is 50% off for life. */
  price: number;
  timeline: string;
  summary: string;
  bestFor: string;
  deliverables: Deliverable[];
};

/** 50% off for life — every card shows the original struck through beside this. */
const OFFER_LABEL = "50% Off Lifetime";
const offerPrice = (price: number) => price / 2;

/** Ordered low → high so services are easy to compare at a glance. */
const SERVICES: Service[] = [
  {
    id: "security",
    name: "Auth + application security audit & hardening",
    price: 25000,
    timeline: "1–2 weeks",
    summary:
      "A practical review of your auth, API routes and deployment surface — with fixes shipped, not just a PDF.",
    bestFor:
      "Teams about to launch a web app that stores user data, or existing apps that need an outside security pass.",
    deliverables: [
      {
        title: "Auth & session review",
        detail:
          "Signup, login, password reset, session cookies, token expiry and role checks reviewed end to end.",
      },
      {
        title: "Input & API hardening",
        detail:
          "Validation at every route boundary, injection checks, rate limiting on auth/contact endpoints and abuse controls.",
      },
      {
        title: "Headers & browser security",
        detail:
          "CSP, HSTS, X-Frame-Options, nosniff, referrer policy, cookie flags and CORS locked down.",
      },
      {
        title: "Secrets & dependencies",
        detail:
          "Environment handling, exposed keys, .env hygiene and a dependency audit with safe upgrades.",
      },
      {
        title: "Deployment review",
        detail:
          "Hosting config, exposed admin routes, storage permissions and error/output leak checks.",
      },
      {
        title: "Report + priority fixes",
        detail:
          "Every finding ranked by severity with reproduction steps, plus critical and high fixes implemented in your repo.",
      },
    ],
  },
  {
    id: "realtime-chat",
    name: "Realtime chat & community features",
    price: 40000,
    timeline: "1–2 weeks",
    summary:
      "Add WebSocket-powered DMs, group chat, presence and community spaces to a new or existing web app — no rewrite needed.",
    bestFor:
      "Products that need live messaging, rooms or online presence wired into the auth and database they already have.",
    deliverables: [
      {
        title: "Socket layer",
        detail:
          "Socket.IO/WebSocket server with an auth handshake, rooms, automatic reconnect and heartbeat presence tracking.",
      },
      {
        title: "DMs, groups & spaces",
        detail:
          "One-to-one messages, group chats or channel-style spaces with unread counts and persistent history.",
      },
      {
        title: "Delivery & ordering",
        detail:
          "Message persistence, optimistic UI, sent/delivered/read states and stable ordering across reconnects.",
      },
      {
        title: "Presence & notifications",
        detail:
          "Online/offline indicators, typing states, unread badges and notification hooks for new messages.",
      },
      {
        title: "Existing app integration",
        detail:
          "Wired into your current auth, database schema and design system instead of spawning a second app.",
      },
      {
        title: "Deployment & handover",
        detail:
          "Scaling notes (sticky sessions, Redis adapter if needed), environment setup and a walkthrough of the moving parts.",
      },
    ],
  },
  {
    id: "android",
    name: "Android app build",
    price: 50000,
    timeline: "3–5 weeks",
    summary:
      "A focused Android MVP connected to your API or backend — built to put in real users' hands.",
    bestFor:
      "Web products that need an Android companion app, or a mobile-first MVP ready for the Play Store.",
    deliverables: [
      {
        title: "Core screens & navigation",
        detail:
          "4–8 key screens built with Kotlin and Jetpack Compose, with a navigation flow that makes sense on phones.",
      },
      {
        title: "Auth & API wiring",
        detail:
          "Login/signup, REST or realtime API integration, token refresh and secure local storage.",
      },
      {
        title: "Offline & UI states",
        detail:
          "Loading, empty, offline and error states handled so the app stays usable on patchy networks.",
      },
      {
        title: "Push notifications",
        detail:
          "Notification setup for the events your users actually need to hear about, where the product calls for it.",
      },
      {
        title: "Play Store-ready build",
        detail:
          "Signed release build, app icon and splash setup, listing asset checklist and versioning.",
      },
      {
        title: "Handover & docs",
        detail:
          "Source in your repo, README with build/release steps and a walkthrough so any developer can ship updates.",
      },
    ],
  },
  {
    id: "web-app",
    name: "Next.js MVP or web app build",
    price: 60000,
    timeline: "2–4 weeks",
    summary:
      "A production-ready Next.js app from rough idea to deploy — auth, database, core screens and the plumbing that makes it real.",
    bestFor:
      "Founders validating an idea, or small teams replacing a manual workflow with a real product.",
    deliverables: [
      {
        title: "Core product screens",
        detail:
          "4–8 key screens in Next.js, TypeScript and Tailwind — responsive from mobile to desktop.",
      },
      {
        title: "Auth & accounts",
        detail:
          "Signup, login, password reset, session handling and protected routes wired to your user model.",
      },
      {
        title: "Data layer & APIs",
        detail:
          "Database schema (PostgreSQL or MongoDB), typed API routes and server actions for the core flows.",
      },
      {
        title: "UX states",
        detail:
          "Loading, empty, error and success states designed properly instead of left as browser defaults.",
      },
      {
        title: "SEO & deployment",
        detail:
          "Metadata, per-page titles and descriptions, sitemap, Open Graph images and production deployment setup.",
      },
      {
        title: "Handover & ownership",
        detail:
          "Full source in your repo, environment docs and a recorded walkthrough — no vendor lock-in.",
      },
    ],
  },
];

const FAQS = [
  {
    q: "How do we start?",
    a: "Message me on WhatsApp or email with what you're building and your deadline. We'll do a short call, then I'll send a written scope, price and timeline before any work starts.",
  },
  {
    q: "How does the 50% off lifetime offer work?",
    a: "Each card shows the standard starting price struck through and the live price beside it at half off. That discounted rate is locked for life for clients who book now — the highlighted price is what you pay.",
  },
  {
    q: "Are these prices fixed?",
    a: "They're starting points for the scope listed on each service, shown low to high with the 50% lifetime discount already applied. After a short call I confirm a fixed quote for the agreed scope, so there are no surprise hourly bills.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes — all work happens remotely. I'm based in New Delhi on IST and overlap with most time zones; pricing is quoted in INR, with a USD or EUR equivalent available on request.",
  },
  {
    q: "Can you take over or fix an existing app?",
    a: "Yes. Security reviews and hardening are built for existing codebases, and I can add realtime or auth features without a rewrite. Share the repo or a staging link and I'll tell you what's realistic.",
  },
  {
    q: "What do you need from me?",
    a: "Access to the existing code or accounts (if any), a short description of the goal and users, brand assets or reference designs, and someone who can approve scope. If you don't have designs yet, I can work from references.",
  },
];

const DESCRIPTION =
  "Freelance services and starting prices from Ayush Choudhary — application security hardening, realtime chat features, Android app builds and Next.js MVPs, ordered low to high with 50% off for life.";
const PAGE_URL = absoluteUrl("/services");
const OG = {
  eyebrow: "Freelance services · 50% off lifetime",
  title: "Services & pricing",
  subtitle:
    "Security hardening, realtime chat, Android builds and Next.js MVPs — 50% off for life, priced low to high.",
};
const OG_IMAGE = ogImage(OG);

export const metadata: Metadata = {
  title: "Services & pricing",
  description: DESCRIPTION,
  alternates: pageAlternates(PAGE_URL),
  openGraph: {
    title: "Services & pricing — Ayush Choudhary",
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "synax.me",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services & pricing — Ayush Choudhary",
    description: DESCRIPTION,
    images: [ogImageUrl(OG)],
  },
};

const JSON_LD = [
  breadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Services", url: PAGE_URL },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${PAGE_URL}#service`,
    name: "Ayush Choudhary — Freelance web & Android development",
    url: PAGE_URL,
    image: ogImageUrl(OG),
    description: DESCRIPTION,
    founder: { "@id": PERSON_ID },
    priceRange: "₹₹",
    telephone: OWNER.phoneE164,
    email: OWNER.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      addressCountry: "IN",
    },
    areaServed: "India and worldwide (remote)",
    sameAs: [
      "https://github.com/user-synax",
      "https://linkedin.com/in/user-synax",
      "https://x.com/user_synax",
      "https://instagram.com/user_synax",
      "https://peerlist.io/usersynax",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Freelance services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        name: service.name,
        description: service.summary,
        url: `${PAGE_URL}#${service.id}`,
        price: offerPrice(service.price),
        priceCurrency: "INR",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: offerPrice(service.price),
          priceCurrency: "INR",
        },
        itemOffered: {
          "@type": "Service",
          name: service.name,
          serviceType: service.name,
          description: service.summary,
          provider: { "@id": PERSON_ID },
          areaServed: "India and worldwide (remote)",
          url: `${PAGE_URL}#${service.id}`,
        },
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${PAGE_URL}#faq`,
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  },
];

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function ServicesPage() {
  return (
    <div className="mx-auto w-full max-w-[640px] lg:max-w-[720px] px-5 pb-24 pt-16 sm:pt-20">
      <JsonLd data={JSON_LD} />
      <Reveal className="flex flex-col gap-3">
        <RevealLine
          as="p"
          index={1}
          className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-accent"
        >
          Freelance services · 50% off lifetime
        </RevealLine>
        <RevealLine
          as="h1"
          index={2}
          className="font-display text-[1.75rem] font-medium leading-[1.15] tracking-tight"
        >
          Services &amp; pricing
        </RevealLine>
        <RevealLine
          as="p"
          index={3}
          className="max-w-[54ch] text-[0.9375rem] leading-relaxed text-muted-foreground"
        >
          Scoped freelance builds from New Delhi, working remotely worldwide.
          Services are ordered low to high, with a lifetime 50% discount already
          applied — original prices are struck through and you still get a
          written scope, fixed quote and timeline before any work starts.
        </RevealLine>
      </Reveal>

      <div className="mt-7 flex flex-wrap items-center gap-2.5">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "default", size: "lg" }))}
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          Book a call on WhatsApp
        </a>
        <a
          href={EMAIL_URL}
          className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
        >
          <Mail className="size-4" aria-hidden="true" />
          Email me
        </a>
      </div>
      <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
        <span>{OWNER.location}</span>
        <span aria-hidden="true">·</span>
        <span>Replies usually within a day</span>
        <span aria-hidden="true">·</span>
        <span className="inline-flex items-center gap-1 text-accent">
          <BadgePercent className="size-3.5" aria-hidden="true" />
          {OFFER_LABEL}
        </span>
      </p>

      <section aria-label="Services" className="mt-12 flex flex-col gap-4">
        {SERVICES.map((service, index) => {
          const livePrice = offerPrice(service.price);
          return (
            <article
              key={service.id}
              id={service.id}
              className="group relative scroll-mt-24 overflow-hidden rounded-lg border border-border bg-surface p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-accent/40 sm:p-6"
            >
              {/* Subtle accent glow + hairline along the top edge. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-16 size-56 rounded-full bg-accent/10 blur-3xl transition-opacity duration-200 group-hover:bg-accent/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
              />

              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
                    <span className="text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>{" "}
                    / {String(SERVICES.length).padStart(2, "0")}
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-raised/80 px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-foreground">
                    <Clock className="size-3" aria-hidden="true" />
                    {service.timeline}
                  </span>
                </div>

                <h2 className="font-display mt-3 text-[1.25rem] leading-[1.25] font-medium tracking-tight sm:text-[1.3125rem]">
                  {service.name}
                </h2>

                <p className="mt-3 max-w-[58ch] text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {service.summary}
                </p>
                <p className="mt-2 max-w-[58ch] text-[0.8125rem] leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground">
                    Best for:{" "}
                  </span>
                  {service.bestFor}
                </p>

                <div className="mt-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-3 rounded-lg border border-border/70 bg-background/60 px-4 py-4">
                  <div>
                    <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-faint">
                      Starting at
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="font-display text-[2rem] leading-none font-medium tracking-tight text-foreground">
                        {inr.format(livePrice)}
                      </span>
                      <s className="text-[0.9375rem] text-faint decoration-faint/70">
                        <span className="sr-only">Original price </span>
                        {inr.format(service.price)}
                      </s>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft px-3 py-1.5 font-mono text-[0.625rem] font-medium uppercase tracking-[0.14em] text-accent">
                    <BadgePercent className="size-3.5" aria-hidden="true" />
                    {OFFER_LABEL}
                  </span>
                </div>

                <div className="mt-6 border-t border-dashed border-border pt-5">
                  <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-faint">
                    What you get
                  </p>
                  <ul className="mt-3 grid gap-x-5 gap-y-3.5 sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <li key={item.title} className="flex gap-2.5">
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-[0.8125rem] leading-snug font-medium text-foreground">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-[0.8125rem] leading-relaxed text-muted-foreground">
                            {item.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-border pt-4">
                  <p className="max-w-[34ch] text-[0.75rem] leading-relaxed text-faint">
                    Fixed quote confirmed after a short call. No hourly
                    surprises.
                  </p>
                  <a
                    href={whatsappUrl(
                      `Hi Ayush — I'd like to talk about your "${service.name}" service (${OFFER_LABEL}).`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "shrink-0",
                    )}
                  >
                    Ask about this on WhatsApp
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <p className="mt-5 text-[0.8125rem] leading-relaxed text-faint">
        Starting prices in INR, ordered low to high. The {OFFER_LABEL} discount
        is already applied — struck-through prices are standard starting
        prices. Final quote depends on scope and is confirmed in writing before
        work begins.
      </p>

      <section aria-labelledby="faq-heading" className="mt-16">
        <div className="-mx-5 mb-4 border-y border-dashed border-border px-5 py-3">
          <h2
            id="faq-heading"
            className="text-[1.0625rem] font-semibold tracking-tight text-foreground"
          >
            Questions
          </h2>
        </div>
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          {FAQS.map((item) => (
            <div
              key={item.q}
              className="border-t border-border p-5 first:border-t-0"
            >
              <h3 className="font-display text-[1.0625rem] leading-[1.3] font-semibold tracking-tight">
                {item.q}
              </h3>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-muted-foreground">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      <aside className="mt-12 rounded-lg border border-border bg-surface p-6">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-accent">
          Something else?
        </p>
        <p className="font-display mt-2 text-[1.375rem] leading-tight font-medium tracking-tight">
          Tell me what you&apos;re building.
        </p>
        <p className="mt-2 max-w-[48ch] text-[0.9375rem] leading-relaxed text-muted-foreground">
          If your project doesn&apos;t fit one of the boxes above, send a short
          note anyway. I&apos;ll tell you honestly whether I&apos;m the right
          fit, or point you somewhere better.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            href={whatsappUrl("Hi Ayush — I have a project in mind.")}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ variant: "default", size: "lg" }))}
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Message on WhatsApp
          </a>
          <Link
            href="/contact"
            className="underline-slide text-sm text-muted-foreground transition-colors hover:text-accent"
          >
            Or use the contact form
          </Link>
        </div>
      </aside>
    </div>
  );
}
