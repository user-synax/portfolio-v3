import type { Metadata } from "next";

import { SITE_URL } from "@/lib/site";

/**
 * `alternates` for a route: its canonical URL.
 *
 * Every route builds its `alternates` through here. Metadata from layout and
 * page is **shallowly merged** (see the bundled docs, generate-metadata.md →
 * Merging), with duplicate keys replaced — one builder keeps every route's
 * canonical in the same shape.
 *
 * `canonical` is passed through untouched: callers pass absolute URLs built
 * from `absoluteUrl`, so every page resolves to the same apex host.
 */
export function pageAlternates(
  canonical: string,
): NonNullable<Metadata["alternates"]> {
  return { canonical };
}

export type OgImageInput = {
  title: string;
  subtitle: string;
  eyebrow?: string;
};

/**
 * The one final social card: public/kground.png (1200×630).
 * `input` is ignored — kept so existing call sites stay unchanged.
 */
export function ogImageUrl(_input?: OgImageInput): string {
  return `${SITE_URL}/kground.png`;
}

export function ogImage(_input?: OgImageInput) {
  return {
    url: ogImageUrl(),
    width: 1200,
    height: 630,
    type: "image/png" as const,
    alt: "Ayush Choudhary — Full Stack Developer",
  };
}
