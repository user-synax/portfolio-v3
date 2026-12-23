# Design System — synax.me

> **This file is the single source of truth for all visual decisions.** If you change the
> look of the site, update this file first, then the code. Do not invent tokens in components.

## Concept

Personal portfolio for Ayush Choudhary. A warm, editorial-dark take on a developer portfolio:
soft serif display type + a quiet grotesque body + mono accents. It should read like a
well-set personal site, not a template.

- **Reference (feel only — do not copy layout/content):** [yashiscool.vercel.app](https://yashiscool.vercel.app)
  — centered narrow content column (max-w ≈ 640px), small/restrained text, generous
  whitespace, subtle hover micro-transitions, minimal chrome.
- **Deliberate differences:** serif display font instead of a single sans; warm amber
  accent instead of a neon green; flat 1px-bordered cards instead of gradient/glassy
  treatments; mono uppercase "eyebrow" labels as the organizing device.

## Fonts

| Role          | Family          | Source                  | Usage                                    |
| ------------- | --------------- | ----------------------- | ---------------------------------------- |
| Display       | Fraunces        | Google Fonts (variable) | Name, page titles, project names. Serif, weight ~500–600, tight leading. Italic allowed for a single emphasized word in the hero. |
| Body / UI     | Geist Sans      | `geist` package         | Everything else (body copy, nav, buttons, form fields). |
| Mono          | Geist Mono      | `geist` package         | Eyebrow labels, tags, meta, small captions. Uppercase + wide tracking for labels. |

Utility classes: `font-display`, `font-sans`, `font-mono` (Tailwind theme aliases).

Rationale: dev portfolios in this space default to one sans + a neon accent. Serif
display + warm amber reads personal and editorial; mono eyebrows give it a technical
anchor. Fraunces optical sizing on.

## Color tokens

Dark by default. **No theme toggle** — it was evaluated and skipped (adds complexity,
no clear value for this site). All tokens live in `src/app/globals.css` as CSS vars.

### Base (dark)

| Token            | Value                              | Notes                            |
| ---------------- | ---------------------------------- | -------------------------------- |
| `--background`   | `#0c0a09` (stone-950)              | Warm near-black page base        |
| `--surface`      | `#131110`                          | Card / widget fill               |
| `--raised`       | `#1c1917` (stone-900)              | Hover fill, active states        |
| `--border`       | `rgba(231 229 228 / 0.08)`         | 1px hairlines only               |
| `--foreground`   | `#e7e5e4` (stone-200)              | Primary text                     |
| `--muted`        | `#a8a29e` (stone-400)              | Secondary text                   |
| `--faint`        | `#78716c` (stone-500)              | Captions, disabled               |

### Accent

| Token               | Value                    | Notes                                        |
| ------------------- | ------------------------ | -------------------------------------------- |
| `--accent`          | `#e8b34b` (warm amber)   | Links, active nav, eyebrows, focus rings     |
| `--accent-hover`    | `#f2c46e`                | Hover of accent elements                     |
| `--accent-soft`     | `rgba(232 179 75 / 0.09)`| Soft tint fills (active nav pill, tag bg)    |
| `--accent-ink`      | `#1c1917`                | Text on accent fills (primary button)        |

**Discipline:** accent is a seasoning, not a paint bucket — links, the active nav item,
the primary CTA, eyebrow labels, focus rings, tiny glyphs. Never large accent fills.

### Semantic (status dots only)

| Token          | Value    | Meaning               |
| -------------- | -------- | --------------------- |
| `--ok`         | `#4ade80`| GitHub / Discord online |
| `--idle`       | `#fbbf24`| Discord idle           |
| `--busy`       | `#f87171`| Discord DND            |
| `--offline`    | `#57534e`| Discord offline        |

## Spacing scale

Base unit **4px**. No custom spacing values outside this scale.

- Section rhythm: 96px desktop / 64px mobile
- Stack gaps: 8 / 12 / 16 / 24 / 32
- Content column: `max-w-[640px]`, widening to `lg:max-w-[720px]` on desktop (shell, header, footer and every page), horizontal padding `px-5`
## Type scale (deliberately restrained)

| Style          | Size / leading      | Weight | Family      | Notes                          |
| -------------- | ------------------- | ------ | ----------- | ------------------------------ |
| Hero name      | clamp(2.5rem, 8vw, 3.25rem) / 1.02 | 500 | Fraunces    | 1–2 words, no decoration      |
| Page title     | 1.75rem / 1.15      | 500    | Fraunces    | H1 on subpages                 |
| Section / card title | 1.0625rem / 1.3 | 600 | Fraunces    | Project names, card titles     |
| Body           | 0.9375rem / 1.7    | 400    | Geist Sans  | Bio, descriptions              |
| Meta           | 0.8125rem / 1.5    | 400    | Geist Sans  | Secondary copy                 |
| Eyebrow        | 0.6875rem, uppercase, tracking 0.16em | 500 | Geist Mono | Widget labels, section labels |
| Tag            | 0.6875rem          | 500    | Geist Mono  | Tech tags                      |

## Radius, borders, elevation

- Radius: 8px cards/buttons, 6px inputs — nothing rounder (the profile avatar
  circle is the one exception)
- Elevation: flat. 1px borders (`--border`). No drop shadows.
- Card hover: border → `rgba(232 179 75 / 0.35)`, translateY(-1px), 150ms
- Focus visible: 2px accent ring, offset 2px

## Motion tokens

| Transition            | Duration | Easing                       | Properties              |
| --------------------- | -------- | ---------------------------- | ----------------------- |
| Route enter           | 280ms    | `cubic-bezier(0.22,1,0.36,1)`| opacity, y 12→0, blur 6→0 |
| Route exit            | 200ms    | `cubic-bezier(0.22,1,0.36,1)`| opacity→0, y→−8, blur 4 |
| Hover micro (links/cards/buttons) | 150ms | ease-out            | color, border, transform |
| Underline reveal      | 200ms    | ease-out                     | background-size slide-in |
| Stagger (hero stack)  | 60ms/el | —                            | opacity, y               |

**Reduced motion:** when `prefers-reduced-motion: reduce`, disable route transitions
entirely (plain container, no AnimatePresence) and make scroll-to-top instant.

The texts-reveal CSS ships its own `prefers-reduced-motion` guard — lines just
appear, no blur-rise.

### Text reveal — top-of-page entrance (from transitions-dev skill, 18-texts-reveal)

Progressive CSS-only variant. `Reveal` / `RevealLine` (`src/components/reveal.tsx`)
settle inside the existing `.t-stagger` container and emit per-line index classes
(`.t-stagger-line--1…6`); there is no client component and no JS toggle. Lines are
visible by default, and the entrance is a CSS `@keyframes` animation that starts
on first paint. Tokens below live in `globals.css` under `:root`.

| Token | Value | Notes |
| --- | --- | --- |
| `--stagger-dur` | `500ms` | line rise duration |
| `--stagger-distance` | `12px` | rise distance |
| `--stagger-stagger` | `40ms` | per-line offset (≤ 6 lines per stack) |
| `--stagger-blur` | `3px` | entrance blur |
| `--stagger-ease` | `cubic-bezier(0.22, 1, 0.36, 1)` | same curve as route transitions |

**Usage:** hero (home) and the page-title stacks on /projects, /services, /about
and /contact only. Content is never hidden waiting for hydration — with JS
blocked, lines stay visible; reduced-motion users skip the animation entirely.
Don't wrap critical above-the-fold copy in more than 6 lines. Case-study
*bodies* never get `Reveal`: only the title stack staggers, the article itself
paints.

## Component patterns

- **Nav (persistent):** top bar inside the 640px column. Wordmark left (Fraunces "Ayush"),
  links right: Home, Projects, Services, About, Contact. Active link:
  accent pill (`bg-accent-soft`); inactive: muted → foreground on hover.
  Below `sm` the five links swap to a hamburger (bordered icon button, icon
  rotates 90° on toggle) opening an animated panel under the bar —
  grid-rows 200ms ease-out with links staggering up 40ms apart; the panel is
  `inert` when closed and disabled under reduced motion.
- **Centre column shell (all pages):** header, main and footer sit inside one
  centred `max-w-[640px] lg:max-w-[720px]` column (`src/app/layout.tsx`) with a pure-black
  (`bg-black`) fill and faint vertical hairlines (`border-x`) running the full
  height. The fixed DotGrid halftone therefore only shows in the side gutters;
  the centre stays flat black. Homepage section titles sit in a full-width
  heading band (`-mx-5 border-y border-dashed px-5 py-3`, semibold title) that
  separates sections edge-to-edge. Cards inside
  the column keep their `--surface` fill.
- **Profile header (home):** replaces the old text-only hero. Banner is a
  column-width tile (`aspect-[3/1]`, `max-h-40` / `sm:max-h-56`), 8px radius,
  hairline border, image `object-cover` with pixelated rendering (a 540×304
  pixel-art GIF, so a panoramic crop would stretch it). Avatar is a 96px/112px
  circle overlapping the banner's bottom-left by 40px/48px, with a 4px
  `--background` ring and a hairline border to separate it. Both files are
  self-hosted in `public/` (`/banner.gif`, `/avatar.jpg`); empty values in
  `src/lib/profile.ts` fall back to a token-only gradient banner and an "A"
  initial avatar. The name keeps the Hero name scale, with the WoodyWink
  sheriff sticker at its top-right. The `<h1>` carries a visually hidden full
  name + role ("Ayush Choudhary — full-stack web & Android developer in New
  Delhi") and the TechText canvas wordmark (`src/components/TechText.jsx`,
  `aria-hidden`) in Fraunces at weight 500, fitted to an 80px/112px box and
  left-aligned to the column edge. Below the name, an intro block: a
  time-based italic greeting with a `SolidStar` sticker right beside it
  (`src/components/hero-greeting.tsx` — visitor-local morning/afternoon/
  evening, static "Good morning!" default so SSR and hydration match), a
  full-width dashed rule, then three bullets — bold lead-in with an inline
  hand-drawn sticker (`CrtMonitor` / `SpiralNotebook` / `PaperPlane`): full
  name + role in New Delhi; FCIT 2026 full-stack teacher internship + Diploma
  in Information Technology; current projects CampusZen, Kivo and Codingo
  linking out via `ProjectLink`. Primary CTA is "Book a call" (WhatsApp
  `wa.me/918826343179`, prefilled message) beside an outline "View projects"
  anchor to `#projects`; the icon-only `SocialLinks` row sits alongside. A
  small mono meta row links About, Services & pricing and Resume (PDF), above
  the view counter.
- **Eyebrow labels:** mono uppercase — card labels and subpage title stacks still start with one; homepage section titles use the heading band under "Centre column shell" instead.
- **Spotlight cards (home "Now building"):** deliberately simple bordered text
  cards (server component, no cover image, no hover preview) for all three
  projects from `src/lib/projects.ts`: mono status eyebrow, Fraunces title
  linking to the live site/repo, tagline, and explicit "Visit site" /
  "GitHub" links plus a "Case study" link to `/projects/[slug]` pinned to the
  card bottom. Three cards in a two-column grid at `sm`, the odd last card
  spanning both columns. The section heading band carries an "All projects"
  link to `/projects`. Hover: -1px lift + accent border (150ms), title →
  accent.
- **Stack chips (home, under the hero):** small bordered chips (`rounded-lg`,
  dashed border, `gap-2` row, `h-9`) with a 20px colorful logo + sans name,
  rendered from one typed config array (`STACK_GROUPS` in
  `src/components/stack-section.tsx`). Primary tools (Next.js, TypeScript, Tailwind, Node.js,
  PostgreSQL) get a slightly brighter neutral border + foreground text — no
  loud color. Every chip gets the standard 150ms hover/focus lift (−1px,
  accent border) plus a CSS-only `role="tooltip"` note from the config on
  hover/focus; both are disabled under reduced motion. Logos render in full
  color — the only "brand color" allowed on the page. Layout (all screens,
  following a reference the owner picked): six groups — Language / Frontend /
  Backend / Database / Infra / Workflow & AI, 26 tools — as numbered rows
  (`01` mono/faint + label in a left column, widening at `sm`/`lg`) separated
  by dashed hairlines; chips are dashed 36px pills with a 20px colorful logo
  and an always-visible name. Every logo is self-hosted at
  `public/stack/<icon>.svg` (26 SVGs, white-forced where the brand mark is
  black) — zero third-party image requests on the home page. Hover/focus
  tooltip shows name + note.
- **Social proof (home, under "Now building"):** real receipts instead of
  invented client quotes — three Fraunces pull-quote cards (`rounded-lg`,
  `bg-surface`, mono `01 · AI search result · …` eyebrow) sourced from the
  AI-search screenshots in `public/social-proof/`, followed by both screenshots
  in a `sm:grid-cols-2` grid (plain `<img>`, lazy, hairline framed, each
  linking to the full image in a new tab, mono caption).
- **Socials section (home, under Stack):** dashed-frame grid (`rounded-lg`,
  dashed hairlines between cells) of profile cells — bordered 40px icon tile,
  name (foreground/500), mono handle below. One column on mobile, two from
  `sm`. Whole cell is the link (new tab; Email = mailto), hover `bg-surface`
  + tile icon → accent, focus inset accent ring. Six live cells: GitHub, X
  (Twitter), Peerlist, Discord, Email (`user-synax@proton.me`) and WhatsApp
  (`+91 88263 43179`). Brand icons live in `src/components/icons.tsx`
  (simple-icons paths, `currentColor`); `src/lib/socials.ts` drives the
  icon-only hero/footer row (Instagram, GitHub, LinkedIn, X, Email, WhatsApp).
- **GitHub stats card (home, under "Social proof"):** contribution calendar from
  Ayush's `contribution-graph.tsx`, inside a bordered `bg-surface` card.
  GitHub-green level ramp (level 0 = muted raised tone), month labels, rolling
  "last year" total + Less/More legend, horizontal scroll auto-pinned to the
  latest week. Cells are 14px circles (radius 7, margin 3) showing the day's
  count as a number when > 0 (dark text on levels 3–4, white below; "99+" cap);
  hovering/focusing a cell shows "11 Jun 2026: 38 contributions". Entrance: grid fades in, colored blocks pop in level-by-level
  (see `LEVEL_REVEAL_*` in the component) — all disabled under reduced motion.
- **Buttons:** one primary (accent fill, `--accent-ink` text, 8px radius); everything
  else is a ghost/outline link-button.
- **Footer wordmark:** the ParticleText canvas (`src/components/ParticleText.jsx`)
  draws "Ayush Developer" in Fraunces 500 at the top of the footer column, in a
  180px-tall box. Particles use the current text color with `#e8b34b` highlights
  (the canvas can't resolve CSS vars); the text is also present as screen-reader
  only content. Socials and copyright stay below it.
- **Socials row:** icon-only 32px square buttons, border, hover: accent border + icon
  color. Placeholder links render as muted non-links (visually "coming soon").
- **Project cards:** bordered rows with eyebrow index (`01`…), Fraunces title (links to
  the case study), tagline, description, mono tag row, outbound links. No images —
  text-only keeps Lighthouse clean.
- **Project case study (`/projects/[slug]`):** fixed header stack (mono status
  eyebrow, Fraunces name, tagline, tag chips, outbound links, 16:9 cover) using the
  standard `Reveal` entrance (the cover is the sixth and last line), then the
  free-form MDX body in `.mdx-prose` — the shared pipeline in
  `src/lib/mdx.tsx`. If a project sets `embed` (a public, no-auth demo URL), the
  cover slot becomes a framed live demo with a mono "no signup" header bar and a
  full-screen link instead of a static image. Ends with a hairline rule and an accent "All projects"
  back-link. The body never animates. Content lives inline in
  `src/lib/projects.ts`.
- **Share profile card (footer):** an outline "Share profile" button in the
  footer opens a flat bordered dialog (`bg-surface`, 8px radius, no blur/glass
  backdrop) previewing a portrait 1080×1350 card and offering Download PNG,
  Copy link, native share (where available), and X / LinkedIn / WhatsApp.
  The PNG is rendered server-side (`src/app/api/share-card`, `next/og`)
  strictly from design tokens — `#0c0a09` ground, `--surface` hairline frame,
  dashed rules, numbered mono rows, Fraunces name, amber only as the small
  eyebrow square — with a QR to `synax.me` on a foreground tile. The card
  image loads only when the dialog opens, so it costs nothing on page views.
  - **Per-page social cards (`/api/og`):** every route passes `title`,
    `subtitle` and an `eyebrow` to `src/lib/metadata.ts → ogImage()` /
    `ogImageUrl()`. The handler renders a 1200×630 PNG with `next/og`
    using the same fonts (`src/lib/og-fonts.ts`, shared with the share
    card) and tokens — warm ground, hairline frame, dashed rules,
    Fraunces title, Geist body, mono meta and one amber square. Long
    query text is clamped so a hand-crafted URL can't blow up the layout.
    Cache-Control: `public, max-age=86400, s-maxage=604800,
    stale-while-revalidate=86400`.
  - **Services (`/services`):** eyebrow → title → body stack (eyebrow and
    description call out the 50% off lifetime offer), then four offer cards
    ordered **low to high** by standard price. Each card is a `rounded-lg
    bg-surface` tile with a subtle accent top hairline and corner glow; hover
    lifts it 1px and brightens the border. Inside: `01 / 04` mono index left,
    timeline pill (clock icon) right, Fraunces title, summary, "Best for",
    a bordered price panel (mono "Starting at", large Fraunces **half price**
    via `Intl.NumberFormat("en-IN")`, `<s>` struck-through standard price,
    accent pill `BadgePercent` + "50% Off Lifetime"), "What you get" two-column
    checklist with `Check` icons and title + detail per deliverable, and a
    dashed footer with a short fixed-quote note plus an outline WhatsApp
    button prefilled per offer. Below: INR disclaimer, Questions section
    (dashed heading band + bordered rows, including how the lifetime offer
    works) and an "Something else?" CTA card. JSON-LD:
    `ProfessionalService` + `OfferCatalog`/`Offer`/`Service` (discounted
    prices) and `FAQPage` (matching the visible FAQ) + `BreadcrumbList`.
  - **About (`/about`):** eyebrow → name → role, WhatsApp + services
    buttons, numbered dashed `<dl>` fact rows (location, role, focus,
    credentials, tools, now), "The short version" prose and social
    links. `ProfilePage` + `BreadcrumbList` JSON-LD.
  - **Contact (`/contact`):** intro stack, two quick-contact cards
    (WhatsApp with full number, Email) above the existing form, then
    socials. `ContactPage` + `BreadcrumbList` JSON-LD.

## Case-study prose (`.mdx-prose`)

Case-study bodies come from MDX strings in `src/lib/projects.ts`, compiled via
`next-mdx-remote` in `src/lib/mdx.tsx`. All styling is plain CSS scoped to
`.mdx-prose` in `globals.css` — CSS is required here because `:not(pre) > code`
is the only way to tell inline code from a fenced block.

- **Body:** `0.9375rem / 1.7`, muted foreground. `p` gap `1.15em`.
- **h2:** Fraunces `1.0625rem / 1.3` weight 600, foreground (doubles as the
  "Section / card title" style), `margin-top 2.25em`.
- **h3:** Geist Sans `0.9375rem` weight 600, foreground, `1.75em`.
- **Lists:** disc/decimal, `faint` markers, `1.35em` indent.
- **Links:** accent + `underline-slide`, hover `--accent-hover`. External links
  open in a new tab; internal ones client-navigate (mapping in
  `src/lib/mdx.tsx`).
- **Inline code:** `--raised` fill, hairline border, 6px radius, **foreground
  text** — accent stays reserved (a code-heavy post must not turn amber).
- **Blockquote:** 2px accent left rule, italic, muted.
- **Code blocks:** Shiki at build time via `rehype-pretty-code`, theme
  **`vitesse-dark`**, `keepBackground: false` so the fill comes from our
  tokens — `--raised` + 1px `--border`, 8px radius, `0.8125rem / 1.65` mono,
  horizontally scrollable. Highlighted lines: `--accent-soft` fill + 2px accent
  edge. Optional `title=` fence renders as a mono uppercase `figcaption`
  sharing the card's top edge.
  *Theme note:* Shiki only supplies token colours; the amber discipline above
  still holds. Don't add a light theme — the site is dark-only.
- **Motion:** none. Prose never animates.
- **System pages (404 / loading / error):** same eyebrow → Fraunces title → muted
  body stack as the subpage titles, inside the same 640px column, so a failure
  still reads as the site. Primary action uses the accent Button, secondary is an
  outline Button. These deliberately skip `Reveal` — an error or 404 should paint
  immediately, not stagger in. The loading skeleton is `bg-raised` blocks with the
  standard `animate-pulse`, sized to the column so content doesn't reflow on swap.

## Performance rules

- Project covers are local PNGs (`/public/projects/`) used on the case-study
  pages only — the home "Now building" cards are text-only, so no cover image
  loads on the home page at all.
- The contribution graph fetches client-side (its data source is a
  render-function compound component) and shows a shimmer placeholder at the
  same footprint while loading.
- Stack logos are self-hosted SVGs in `public/stack/<icon>.svg` (26 icons,
  from skillicons.dev / simpleicons, white-forced where the brand mark is
  black) and render as plain `<img>` (20px, lazy) — no third-party image
  requests on the home page.
- Case-study bodies are compiled at build time (`generateStaticParams`
  pre-renders every project) — Shiki highlighting and MDX compilation cost
  nothing at request time, and no client JS ships for prose.
- Client JS is limited to: route transition wrapper, nav active state, contact
  form, contribution graph, hero role loop (`DiaText`) and `HeroGreeting`
  (`useSyncExternalStore`). `Reveal` is a server component with CSS-only
  animation. No state library (Zustand skipped — no cross-component client
  state exists).