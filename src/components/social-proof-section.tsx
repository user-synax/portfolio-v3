"use client";

import { ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";
import { useRef } from "react";

import { Button } from "@/components/ui/button";

/**
 * Social proof carousel for the home page. Drop screenshots in
 * /public/social-proof/ and list them in SLIDES; until then one placeholder
 * slide renders. Swipe on touch, arrows on desktop — no autoplay.
 */
type Slide = {
  src: string;
  alt: string;
  caption: string;
  /** Source image pixel size — set it to avoid layout shift. */
  width?: number;
  height?: number;
  /** Optional link to the original post / profile. */
  href?: string;
};

const SLIDES: Slide[] = [
  {
    src: "/social-proof/a1.jpeg",
    alt: "About me on google search ai mode.",
    caption: "Google AI Mode · Search Engine",
    width: 1239,
    height: 578,
    href: "https://share.google/aimode/HDyzLzCzI7QkuHX6Z",
  },
  {
    src: "/social-proof/a2.jpeg",
    alt: "About me on ChatGpt.",
    caption: "ChatGpt · LLM",
    width: 1239,
    height: 578,
    href: "https://chatgpt.com/s/t_6b0fb7eb5f908191a61f487ef3d00f89",
  },
];

export function SocialProofSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  function scroll(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * track.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  return (
    <section aria-label="Social proof" className="mt-16">
      <div className="mb-3 flex items-center gap-3">
        <h2 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
          Social proof
        </h2>
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
        {SLIDES.length > 1 && (
          <div
            role="group"
            aria-label="Social proof carousel controls"
            className="flex items-center gap-1"
          >
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              aria-label="Previous image"
              onClick={() => scroll(-1)}
            >
              <ChevronLeft />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              aria-label="Next image"
              onClick={() => scroll(1)}
            >
              <ChevronRight />
            </Button>
          </div>
        )}
      </div>

      <div
        ref={trackRef}
        aria-roledescription="carousel"
        aria-label="Social proof images"
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {SLIDES.length === 0 ? (
          <div
            role="group"
            aria-roledescription="slide"
            className="flex aspect-[4/3] w-full shrink-0 snap-center flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-surface px-4 text-center"
          >
            <ImageIcon className="size-5 text-faint" aria-hidden="true" />
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
              Images coming soon
            </p>
            <p className="text-[0.8125rem] leading-relaxed text-muted-foreground">
              Drop screenshots in <code>public/social-proof/</code> and add them
              to <code>SLIDES</code> in this component.
            </p>
          </div>
        ) : (
          SLIDES.map((slide, index) => (
            <figure
              key={slide.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${SLIDES.length}`}
              className="w-full shrink-0 snap-center"
            >
              <div className="overflow-hidden rounded-lg border border-border bg-surface">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={slide.src}
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  loading="lazy"
                  className="block h-auto w-full"
                />
                <figcaption className="border-t border-border px-3 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-muted-foreground">
                  {slide.href ? (
                    <a
                      href={slide.href}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors duration-150 hover:text-accent"
                    >
                      {slide.caption}
                    </a>
                  ) : (
                    slide.caption
                  )}
                </figcaption>
              </div>
            </figure>
          ))
        )}
      </div>
    </section>
  );
}
