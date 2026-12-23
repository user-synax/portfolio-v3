export type Project = {
  name: string;
  /** URL segment for the case study: /projects/<slug>. */
  slug: string;
  tagline: string;
  description: string;
  tags: string[];
  /** Public site / demo link, if any. */
  site?: string;
  /** Public repo link, if any. */
  repo?: string;
  /** 16:9 cover under /public/projects/ (optional). */
  cover?: string;
  /** Live, no-auth demo URL framed in the case-study header (replaces cover). */
  embed?: string;
  /** Short launch state, used as the case-study eyebrow. */
  status?: string;
  /**
   * Case-study body, MDX. Rendered with shared `src/lib/mdx.tsx`, under the
   * fixed header on /projects/[slug].
   */
  content: string;
};

/**
 * Project list for /projects and the /projects/[slug] case studies.
 * All facts come from the real builds — no invented users, revenue or metrics.
 */
export const projects: Project[] = [
  {
    name: "CampusZen",
    slug: "campuszen",
    tagline: "A verified student social network for Indian colleges.",
    description:
      "Verified student social network with a realtime feed, text and voice chat, and a cosmetic economy. Currently in soft launch.",
    tags: ["Next.js", "TypeScript", "Realtime", "Voice chat"],
    site: "https://campuszen.tech",
    repo: "https://github.com/user-synax/campus-zen",
    cover: "/projects/campuszen.png",
    status: "Soft launch",
    content: `## The problem

College life in India runs on a patchwork of WhatsApp groups, Instagram pages and notice boards. Nothing is built for the campus itself — and nothing is verified, so anyone can claim to be from anywhere.

## What I built

CampusZen is a verified student social network. Students join with their college identity, then get a social feed, real-time chat, voice chat and a cosmetic economy in one product. The stack is Next.js and TypeScript end to end.

## The outcome

A campus-only social graph with realtime text and voice built in, wrapped in a cosmetic loop that gives students a reason to keep coming back. The useful part is the combination: verification, conversation and identity in one place instead of three group chats and a notice board.

## The hard part

Realtime chat plus voice chat is a different beast from a CRUD app: sockets, presence and reconnection all have to behave at the same time. Keeping messages ordered and presence accurate while voice is live is the engineering problem worth solving.

## Where it stands

In soft launch at [campuszen.tech](https://campuszen.tech). The source is on [GitHub](https://github.com/user-synax/campus-zen).
`,
  },
  {
    name: "Kivo",
    slug: "kivo",
    tagline: "A realtime chat platform built around deep customization.",
    description:
      "WhatsApp-style DMs and groups meet Discord-style Spaces and Channels — a realtime chat platform built around deep customization. Currently in beta.",
    tags: ["Realtime", "Chat", "WebSocket", "Customization"],
    site: "https://kivo.usersynax.dev",
    repo: "https://github.com/user-synax/Kivo",
    cover: "/projects/kivo.png",
    status: "Beta",
    content: `## The problem

Chat apps force a format on you: WhatsApp for DMs, Discord for communities, something else for everything in between. The tool decides how you talk.

## What I built

Kivo combines WhatsApp-style DMs and groups with Discord-style Spaces and Channels. Messages move over WebSockets, and a customization layer sits on top so people can shape how spaces, channels and messages look and behave.

## The outcome

One realtime chat platform where the format bends to the community instead of the other way around — DMs, groups, spaces and channels under one roof, with deep customization as the core feature rather than an add-on.

## The hard part

Customization is easy to demo and hard to keep consistent: every user shapes their own view, while the shared state underneath has to stay one truth. Presence, message ordering and delivery all have to survive that.

## Where it stands

In beta at [kivo.usersynax.dev](https://kivo.usersynax.dev). Source on [GitHub](https://github.com/user-synax/Kivo).
`,
  },
  {
    name: "Codingo",
    slug: "codingo",
    tagline: "A free, Duolingo-style web app for learning programming",
    description: `A free, Duolingo-style web app for learning programming.
Bite-sized lessons. Real code in your browser. Gamified. Fun. For everyone.`,
    tags: ["Next.js", "TypeScript", "MongoDB", "Bun"],
    site: "https://codingo.synax.me",
    repo: "https://github.com/user-synax/codingo",
    status: "Live",
    embed: "https://codingo.synax.me/demo",
    content: `## The problem

Learning to code usually starts with a wall of videos or a paid course. The first ten minutes decide whether someone keeps going.

## What I built

Codingo is a free, Duolingo-style web app for learning programming: bite-sized lessons, real code in the browser and enough gamification that a streak feels worth keeping. Built with Next.js, TypeScript, MongoDB and Bun.

## The outcome

A zero-friction first lesson anyone can play without an account. Lesson 1 alone covers five exercise types — multiple choice, fill-in-the-blank, predict-the-output, arranging blocks and writing code — so a new learner is writing real code before signing up for anything.

## The hard part

Running learner code, checking it instantly and keeping the loop fun at the same time is the whole product. The live demo on this page is the real Lesson 1, embedded and playable with no signup.

## Where it stands

Live at [codingo.synax.me](https://codingo.synax.me). Full courses, XP and streaks need a free account.
`,
  },
];

/** One project by its URL slug, or `undefined` for an unknown slug. */
export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
