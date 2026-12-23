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

/** Per-page 1200×630 social card rendered by /api/og. */
export function ogImageUrl({ title, subtitle, eyebrow }: OgImageInput): string {
  const params = new URLSearchParams({ title, subtitle });
  if (eyebrow) params.set("eyebrow", eyebrow);
  return `${SITE_URL}/api/og?${params.toString()}`;
}

export function ogImage(input: OgImageInput) {
  return {
    url: ogImageUrl(input),
    width: 1200,
    height: 630,
    alt: input.eyebrow ? `${input.eyebrow} — ${input.title}` : input.title,
  };
}
