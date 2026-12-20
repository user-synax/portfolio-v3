import type { Metadata } from "next";

import { GithubStatsSection } from "@/components/github-stats";
import { HeroContent } from "@/components/hero-content";
import { SocialsSection } from "@/components/socials-section";
import { SpotlightSection } from "@/components/spotlight-card";
import { StackSection } from "@/components/stack-section";
import { pageAlternates } from "@/lib/metadata";

export const metadata: Metadata = {
  title: {
    absolute: "Ayush — Full-stack developer in Delhi",
  },
  description:
    "Self-taught full-stack developer in Delhi building CampusZen and Kivo with Next.js, TypeScript and Tailwind.",
  alternates: pageAlternates("https://synax.me/"),
  openGraph: {
    title: "Ayush — Full-stack developer in Delhi",
    description:
      "Self-taught full-stack developer in Delhi building CampusZen and Kivo with Next.js, TypeScript and Tailwind.",
    url: "https://synax.me/",
    siteName: "synax.me",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ayush — Full-stack developer building and securing web apps",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayush — Full-stack developer in Delhi",
    description:
      "Self-taught full-stack developer in Delhi building CampusZen and Kivo with Next.js, TypeScript and Tailwind.",
    images: ["/og-image.png"],
  },
};

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-[640px] lg:max-w-[720px] px-5 pb-24 pt-16 sm:pt-24">
      <HeroContent />

      <StackSection />

      <SocialsSection />

      <SpotlightSection />

      <GithubStatsSection />
    </div>
  );
}