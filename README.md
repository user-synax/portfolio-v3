# synax.me — Ayush Choudhary's portfolio

Portfolio and freelance services for **Ayush Choudhary**
([@user-synax](https://github.com/user-synax)) — full-stack web & Android
developer in New Delhi. Live at [synax.me](https://synax.me).

Stack: **Next.js (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui ·
Framer Motion · Bun**.

## Routes

- `/` — hero intro, stack, socials, all three projects, social proof receipts, GitHub stats
- `/projects` + `/projects/[slug]` — outcome-driven case studies (CampusZen, Kivo, Codingo)
- `/services` — four scoped freelance offers ordered low to high, 50% off for life (struck-through standard price + half price), detailed deliverables, FAQ and WhatsApp booking
- `/about` — bio, credentials (FCIT 2026 internship, Diploma in IT) and focus
- `/contact` — WhatsApp/email quick contact plus the rate-limited contact form
- `/api/og` — per-page 1200×630 social cards rendered with `next/og`
- `/api/share-card`, `/sitemap.xml`, `/robots.txt`

## Design

All visual decisions — fonts, color tokens, spacing scale, motion timings —
live in **[design.md](./design.md)**. It is the single source of truth: change
the design there first, then the code.

## Getting started

```bash
bun install
bun run dev       # http://localhost:3000
bun run build     # production build (typechecks)
bun run lint
bun run typecheck
```

## Configuration

See [.env.example](./.env.example):

- `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO` — power the contact form.
  The form POSTs to [`src/app/api/contact/route.ts`](./src/app/api/contact/route.ts),
  which validates + sends via [Resend](https://resend.com). Until
  `RESEND_API_KEY` is set the route answers 503 and the form shows a
  friendly "not set up yet" note. `CONTACT_TO` defaults to
  `user-synax@proton.me`.
- `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` (or the Vercel KV
  aliases `KV_REST_API_URL` / `KV_REST_API_TOKEN`) — power the public
  "Portfolio views" counter shown in the hero and footer. The home page
  POSTs once per load to [`src/app/api/views/route.ts`](./src/app/api/views/route.ts),
  which INCRs `portfolio:views` in Redis via plain REST `fetch` (no SDK).
  Unset → counter hidden everywhere.
- `NEXT_PUBLIC_DISCORD_ID` — reserved for a Lanyard Discord status widget;
  currently unused by the home sections.

## SEO

- **Metadata** — full name, role and location across the root layout and every
  page; canonicals built with `pageAlternates()`.
- **Per-page OG images** — every route passes a title/subtitle/eyebrow to
  `/api/og`, which renders a 1200×630 card with the same fonts and color
  tokens as the site; JSON-LD uses the same URL.
- **Structured data** — `Person` + `WebSite` in the root layout;
  `ProfessionalService` + `Offer`/`Service` + `FAQPage` on `/services`;
  `ProfilePage` on `/about`; `CollectionPage` on `/projects`;
  `CreativeWork`/`SoftwareApplication` on case studies;
  `ContactPage` on `/contact`; `BreadcrumbList` routes.
- **Sitemap** — `/sitemap.xml` lists only indexable routes, with
  content dates rather than `new Date()` on every request.
- **Security headers** — `next.config.ts` adds `X-Content-Type-Options`,
  `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS and a
  `frame-ancestors 'none'` CSP, and disables `X-Powered-By`.
- **No soft-404s** — `/projects/[slug]` sets `dynamicParams = false`, so
  unknown slugs return a real 404.

## Structure

```
public/
  avatar.jpg, banner.gif  # self-hosted profile images
  stack/                  # self-hosted stack icons (26 SVGs)
  social-proof/           # real AI-search screenshots used on the home page
src/
  app/                    # routes: /, /projects, /services, /about,
                          #         /contact, /api/*, /sitemap.xml
    api/og/               # per-page OG image renderer (next/og)
    api/share-card/       # portrait profile share card (next/og + QR)
    not-found.tsx         # 404 — caught by the root layout, on-brand
  components/
    site-header.tsx       # persistent nav (stays mounted across routes)
    site-footer.tsx       # persistent footer + socials + share card
    page-transition.tsx   # AnimatePresence route transitions (reduced-motion aware)
    social-proof-section.tsx
    spotlight-card.tsx    # home "Now building" cards for all three projects
    stack-section.tsx     # self-hosted stack chips (server component)
    contact-form.tsx      # validated form → POST /api/contact (Resend)
    github-stats.tsx      # contribution calendar (client-fetched)
  lib/                    # site identity/links, schema, metadata helpers,
                          # projects, rate limiter, view counter
```

## TODO for Ayush

- [ ] Add a `RESEND_API_KEY` and verify the sending domain in Resend so the
      contact form actually delivers (see `.env.example`)
- [ ] Swap `/api/contact`'s in-process rate limiter for Upstash Ratelimit /
      Vercel KV once it gets traffic (see [`src/lib/rate-limit.ts`](./src/lib/rate-limit.ts)
      — in-process state resets on every cold start)
- [ ] Set Upstash Redis env vars to turn on the view counter
