/**
 * "Social proof" section for the home page — real receipts instead of
 * invented client quotes: Appwrite's X post (rendered like the post
 * itself), followed by two AI-search result screenshots.
 */
import {
  BadgeCheck,
  BarChart3,
  Bookmark,
  Heart,
  MessageCircle,
  Repeat2,
  Share2,
} from "lucide-react";

import { XIcon } from "@/components/icons";

const TWEET_URL = "https://x.com/appwrite/status/2138914027766227334";
const APPWRITE_URL = "https://x.com/appwrite";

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

      {/* X post, rendered like the original — X's own dark colours, scoped to this card. */}
      <article
        aria-label="Appwrite's post on X congratulating Ayush on winning an Appwrite hoodie"
        className="mt-5 rounded-2xl border border-[#2f3336] bg-black p-4 text-[#e7e9ea] sm:p-5"
      >
        <div className="flex items-start gap-3">
          <a
            href={APPWRITE_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Appwrite on X"
            className="shrink-0 rounded-full focus-visible:ring-2 focus-visible:ring-[#1d9bf0] focus-visible:outline-none"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/social-proof/appwrite-avatar.jpg"
              alt=""
              width={400}
              height={400}
              loading="lazy"
              decoding="async"
              className="size-10 rounded-full bg-[#2f3336] object-cover"
            />
          </a>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <a
                href={APPWRITE_URL}
                target="_blank"
                rel="noreferrer"
                className="truncate text-[15px] leading-tight font-bold text-white hover:underline focus-visible:ring-2 focus-visible:ring-[#1d9bf0] focus-visible:outline-none"
              >
                Appwrite
              </a>
              <BadgeCheck
                className="size-[18px] shrink-0 fill-[#ffd400] text-black"
                aria-label="Verified account"
              />
              <span className="truncate text-[15px] text-[#71767b]">
                @appwrite ·{" "}
                <a
                  href={TWEET_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline focus-visible:ring-2 focus-visible:ring-[#1d9bf0] focus-visible:outline-none"
                >
                  Jan 1, 2027
                </a>
              </span>
            </div>

            <div className="mt-1 text-[15px] leading-normal whitespace-pre-line">
              <p>
                We&apos;re kicking off 2027 with some good news! 🎉
              </p>
              <p className="mt-4">
                Congratulations to{" "}
                <a
                  href="https://x.com/Emma_jeta"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#1d9bf0] hover:underline focus-visible:ring-2 focus-visible:ring-[#1d9bf0] focus-visible:outline-none"
                >
                  @Emma_jeta
                </a>
                ,{" "}
                <a
                  href="https://x.com/User_Synax"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#1d9bf0] hover:underline focus-visible:ring-2 focus-visible:ring-[#1d9bf0] focus-visible:outline-none"
                >
                  @User_Synax
                </a>
                , and Orlando Dorival on winning an Appwrite hoodie in our
                2026 Rewind giveaway!
              </p>
              <p className="mt-4">
                Thanks to everyone who shared their Rewind. We can&apos;t wait
                to see what you build this year!
              </p>
            </div>

            <a
              href={`${TWEET_URL}/photo/1`}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Appwrite's post photo on X"
              className="mt-3 block overflow-hidden rounded-2xl border border-[#2f3336] focus-visible:ring-2 focus-visible:ring-[#1d9bf0] focus-visible:outline-none"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/social-proof/appwrite-tweet.jpg"
                alt="Appwrite Rewind 2026 Winners graphic naming Ayush, Orlando D. and Emma"
                width={2400}
                height={1256}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </a>

            <div
              aria-hidden="true"
              className="mt-3 flex max-w-[425px] items-center justify-between text-[13px] text-[#71767b]"
            >
              <span className="inline-flex items-center gap-1">
                <MessageCircle className="size-[18px]" /> 1
              </span>
              <span className="inline-flex items-center gap-1">
                <Repeat2 className="size-5" /> 1
              </span>
              <span className="inline-flex items-center gap-1">
                <Heart className="size-[18px]" /> 9
              </span>
              <span className="inline-flex items-center gap-1">
                <BarChart3 className="size-[18px]" /> 854
              </span>
              <span className="inline-flex items-center gap-2">
                <Bookmark className="size-[18px]" />
                <Share2 className="size-[18px]" />
              </span>
            </div>
            <span className="sr-only">
              1 reply, 1 repost, 9 likes, 854 views on X, Jan 1 2027.
            </span>
          </div>

          <a
            href={TWEET_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Open Appwrite's post on X"
            className="shrink-0 text-white focus-visible:ring-2 focus-visible:ring-[#1d9bf0] focus-visible:outline-none"
          >
            <XIcon className="size-5" />
          </a>
        </div>
      </article>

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
