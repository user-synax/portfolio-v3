import Link from "next/link";

import { HeroGreeting } from "@/components/hero-greeting";
import { Reveal, RevealLine } from "@/components/reveal";
import { SocialLinks } from "@/components/social-links";
import TechText from "@/components/TechText";
import { buttonVariants } from "@/components/ui/button";
import { ViewCounter } from "@/components/view-counter";
import { WHATSAPP_URL } from "@/lib/site";
import { getViewCount } from "@/lib/view-counter";
import { profile } from "@/lib/profile";
import { cn } from "@/lib/utils";
import { CrtMonitor, PaperPlane, SolidStar, SpiralNotebook, WoodyWink } from "trazo-stickers";

const PROJECT_LINKS = {
  CampusZen: "https://campuszen.tech",
  Kivo: "https://kivo.usersynax.dev",
  Codingo: "https://codingo.synax.me",
} as const;

function ProjectLink({ name }: { name: keyof typeof PROJECT_LINKS }) {
  return (
    <a
      href={PROJECT_LINKS[name]}
      target="_blank"
      rel="noreferrer"
      aria-label={`${name} — open live site`}
      className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent/60"
    >
      {name}
    </a>
  );
}

export async function HeroContent() {
  const views = await getViewCount();

  return (
    <div>
      {/* Banner + overlapping avatar. Plain <img> so any URL in profile.ts works
          without next/image remote config. */}
      <div className="relative">
        <div
          className="aspect-[3/1] max-h-40 overflow-hidden rounded-lg border border-border sm:max-h-56"
          style={
            profile.bannerUrl
              ? undefined
              : {
                  background:
                    "linear-gradient(135deg, var(--raised), var(--surface) 55%, var(--accent-soft))",
                }
          }
        >
          {profile.bannerUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.bannerUrl}
              alt=""
              width={540}
              height={304}
              fetchPriority="high"
              className="size-full object-cover [image-rendering:pixelated]"
            />
          )}
        </div>
        <div className="relative -mt-10 ml-4 size-24 overflow-hidden rounded-full border border-border bg-raised ring-4 ring-background sm:-mt-12 sm:ml-5 sm:size-28">
          {profile.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.avatarUrl}
              alt="Ayush Choudhary"
              width={112}
              height={112}
              className="size-full object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex size-full items-center justify-center font-display text-4xl text-muted"
            >
              A
            </span>
          )}
        </div>
      </div>

      <Reveal className="mt-2 flex flex-col gap-4">
        <RevealLine as="div" index={3}>
          <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
            <h1 className="font-display h-20 w-40 font-medium sm:h-28 sm:w-56">
              <span className="sr-only">
                Ayush Choudhary — freelance full-stack web &amp; Android developer in New Delhi
              </span>
              {/* align-left + -5% cancels TechText's built-in 5% inset so the
                  word lines up with the bio below on every screen size. */}
              <span aria-hidden="true" className="block size-full">
                <TechText
                  text="Ayush"
                  align="center"
                  accentColor="#f10000"
                  fontWeight={500}
                  intro="assemble"
                  style={{ marginLeft: "-5%" }}
                  sweep={true}
                />
              </span>
            </h1>
            <WoodyWink size={64} rotate={-4} />
          </div>
        </RevealLine>
        <RevealLine as="div" index={4}>
          <div className="flex items-center gap-3">
            <HeroGreeting />
            <SolidStar size={36} />
          </div>
          <div className="-mx-5 mt-4 border-t border-dashed border-border" aria-hidden="true" />
          <ul className="mt-5 flex flex-col gap-4">
            <li className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-2 size-1.5 shrink-0 rounded-full bg-faint"
              />
              <p className="text-[0.9375rem] leading-relaxed text-zinc-300">
                <strong className="font-medium text-foreground">
                  I&apos;m Ayush Choudhary — a full-stack web &amp; Android developer in New Delhi
                </strong>{" "}
                <span className="mx-0.5 inline-block align-[-0.4em]">
                  <CrtMonitor size={28} />
                </span>{" "}
                building secure apps from the first rough idea to things real
                people open every day.
              </p>
            </li>
            <li className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-2 size-1.5 shrink-0 rounded-full bg-faint"
              />
              <p className="text-[0.9375rem] leading-relaxed text-zinc-300">
                <strong className="font-medium text-foreground">
                  Full-stack teacher intern at FCIT (2026) with a Diploma in
                  Information Technology
                </strong>{" "}
                <span className="mx-0.5 inline-block align-[-0.4em]">
                  <SpiralNotebook size={28} />
                </span>{" "}
                — I write down the decisions, mistakes, and lessons along the
                way, because the process is often more useful than a polished
                launch announcement.
              </p>
            </li>
            <li className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-2 size-1.5 shrink-0 rounded-full bg-faint"
              />
              <p className="text-[0.9375rem] leading-relaxed text-zinc-300">
                <strong className="font-medium text-foreground">
                  Right now, I&apos;m shipping <ProjectLink name="CampusZen" />,{" "}
                  <ProjectLink name="Kivo" /> and <ProjectLink name="Codingo" />
                </strong>{" "}
                <span className="mx-0.5 inline-block align-[-0.4em]">
                  <PaperPlane size={26} />
                </span>{" "}
                and becoming a sharper, more secure developer with every release.
              </p>
            </li>
          </ul>
        </RevealLine>
        <RevealLine index={5}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Book a 15-minute call on WhatsApp"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                )}
              >
                Book a call
              </a>
              <a
                href="#projects"
                aria-label="View projects — scroll to projects section"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                )}
              >
                View projects
              </a>
            </div>
            <SocialLinks />
          </div>
          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.75rem] text-faint">
            <Link
              href="/about"
              className="underline-slide text-muted-foreground transition-colors hover:text-accent"
            >
              About
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/services"
              className="underline-slide text-muted-foreground transition-colors hover:text-accent"
            >
              Services &amp; pricing
            </Link>
            <span aria-hidden="true">·</span>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="underline-slide text-muted-foreground transition-colors hover:text-accent"
            >
              Resume (PDF)
            </a>
          </p>
          <ViewCounter initialViews={views} ping className="mt-3 block" />
        </RevealLine>
      </Reveal>
    </div>
  );
}
