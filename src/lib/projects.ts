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
   * Case-study body, MDX. Rendered with the same pipeline as blog posts
   * (see src/lib/mdx.tsx), under the fixed header on /projects/[slug].
   */
  content: string;
};

/**
 * Project list for /projects and the /projects/[slug] case studies.
 *
 * TODO(ayush): the drafts below are scaffolded from the project summaries —
 * replace each TODO block with the real story (what broke, what you decided,
 * what shipped). No invented metrics.
 */
export const projects: Project[] = [
  {
    name: "CampusZen",
    slug: "campuszen",
    tagline: "A verified student social network for Indian colleges.",
    description:
      "Full Stack Social Media, Tons of features, Real-time chat, voice chat, and a cosmetic economy for verified college students. Currently at soft-launch stage.",
    tags: ["Next.js", "TypeScript", "Realtime", "Voice chat"],
    site: "https://campuszen.tech",
    repo: "https://github.com/user-synax/campus-zen",
    cover: "/projects/campuszen.png",
    status: "Soft launch",
    content: `## The problem

College life in India runs on a patchwork of WhatsApp groups, Instagram pages and notice boards. Nothing is built for the campus itself, and nothing is verified, so anyone can claim to be from anywhere.


## The approach

CampusZen is a verified student social network. Students join with their college identity, then get a full social feed, real-time chat, voice chat and a cosmetic economy on top. The stack is Next.js and TypeScript end to end.


## The hard part

Realtime chat plus voice chat is a different beast from a CRUD app: sockets, presence and reconnection all have to behave at the same time.


## Where it stands

Soft launch right now.
`,
  },
  {
    name: "Kivo",
    slug: "kivo",
    tagline: "A realtime chat platform built around deep customization.",
    description:
      "Combines WhatsApp-style DMs and groups with Discord-style Spaces and Channels. The core idea: let users customize everything about how they chat.",
    tags: ["Realtime", "Chat", "WebSocket", "Customization"],
    site: "https://kivo.usersynax.dev",
    repo: "https://github.com/user-synax/Kivo",
    cover: "/projects/kivo.png",
    status: "Beta",
    content: `## The problem

Chat apps force a format on you: WhatsApp for DMs, Discord for communities, something else for everything in between. Kivo starts from the opposite idea: how you chat should be fully yours.


## The approach

Kivo combines WhatsApp-style DMs and groups with Discord-style Spaces and Channels. Messages move over WebSockets, and a customization layer sits on top: how spaces, channels and messages look and behave.


## The hard part

Customization is easy to demo and hard to keep consistent: every user shapes their own view, but the shared state underneath has to stay one truth. Presence, message ordering and delivery all have to survive that.


## Where it stands

Beta.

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


## The approach

Codingo is a free, Duolingo-style web app for learning programming: bite-sized lessons, real code in the browser, and enough gamification that a streak feels worth keeping. Built with Next.js, TypeScript, MongoDB and Bun.


## The hard part

Running learner code, checking it instantly and keeping the loop fun at the same time is the whole product.


## Where it stands

Live at codingo.synax.me. The demo above is the real Lesson 1 — multiple choice, fill-in-the-blank, predict-the-output, arranging blocks and a write-code exercise — playable with no signup. Full courses, XP and streaks need a free account.
`,
  },
];

/** One project by its URL slug, or `undefined` for an unknown slug. */
export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
