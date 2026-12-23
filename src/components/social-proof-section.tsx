/**
 * "Social proof" section for the home page — real receipts instead of
 * invented client quotes: three pull-quotes from AI-search result
 * screenshots, followed by the two screenshots themselves.
 */

const QUOTES = [
  {
    source: "AI search result · Profile overview",
    text: "Ayush (user-synax / usersynax) is a self-taught full-stack web and Android developer based in Delhi, India, who focuses on building and securing web applications.",
  },
  {
    source: "AI search result · Developer profile",
    text: "UserSynax (@user-synax) is the online identity of Ayush Choudhary, a self-taught full-stack web developer based in Delhi, India, focused on building real-world web applications, real-time systems and system design.",
  },
  {
    source: "AI search result · Background",
    text: "Completed a Full-Stack Teacher Internship at FCIT in 2026 and holds a Diploma in Information Technology.",
  },
];

const SHOTS = [
  {
    src: "/social-proof/a1.jpeg",
    width: 1239,
    height: 578,
    caption: "AI search result — profile overview",
    alt: "AI search result for usersynax ayush: profile summary naming Ayush as a self-taught full-stack web and Android developer in Delhi, with stack, projects CampusZen, Kivo and Codingo, and the FCIT internship.",
  },
  {
    src: "/social-proof/a2.jpeg",
    width: 842,
    height: 531,
    caption: "AI search result — developer profile",
    alt: "AI search result for Usersynax ayush: profile for Ayush Choudhary listing full-stack specialization, tech stack, and notable projects CampusZen and Kivo.",
  },
];

export function SocialProofSection() {
  return (
    <section aria-label="Social proof" className="mt-16">
      <div className="-mx-5 mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-y border-dashed border-border px-5 py-3">
        <h2 className="text-[1.0625rem] font-semibold tracking-tight text-foreground">
          Social proof
        </h2>
        <span className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
          AI search · public profiles
        </span>
      </div>

      <p className="max-w-[54ch] text-[0.9375rem] leading-relaxed text-muted-foreground">
        No stock logos or invented client quotes. Here&apos;s what public
        profiles and AI search results actually return when you look me up.
      </p>

      <div className="mt-5 flex flex-col gap-3">
        {QUOTES.map((quote, index) => (
          <blockquote
            key={quote.source}
            className="rounded-lg border border-border bg-surface p-5"
          >
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-accent">
              {String(index + 1).padStart(2, "0")} · {quote.source}
            </p>
            <p className="font-display mt-2 text-[1.0625rem] leading-[1.45] font-medium tracking-tight text-foreground">
              &ldquo;{quote.text}&rdquo;
            </p>
          </blockquote>
        ))}
      </div>

      <div className="mt-4 grid items-start gap-3 sm:grid-cols-2">
        {SHOTS.map((shot) => (
          <figure key={shot.src} className="flex flex-col gap-2">
            <a
              href={shot.src}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${shot.caption} screenshot`}
              className="block overflow-hidden rounded-lg border border-border bg-surface transition-colors duration-150 hover:border-accent/35 focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:outline-none"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </a>
            <figcaption className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
