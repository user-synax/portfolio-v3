import type { Metadata } from "next";

import { GithubStatsSection } from "@/components/github-stats";
import { HeroContent } from "@/components/hero-content";
import { SocialProofSection } from "@/components/social-proof-section";
import { SocialsSection } from "@/components/socials-section";
import { SpotlightSection } from "@/components/spotlight-card";
import { StackSection } from "@/components/stack-section";
import { ogImage, ogImageUrl, pageAlternates } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";

const TITLE = "Ayush Choudhary — Full-stack web & Android developer";
const DESCRIPTION =
  "Portfolio of Ayush Choudhary, a full-stack web and Android developer in New Delhi building secure Next.js apps, realtime chat products and Android apps. Projects: CampusZen, Kivo and Codingo.";
const OG = {
  eyebrow: "Portfolio · New Delhi",
  title: "Ayush Choudhary",
  subtitle:
    "Full-stack web & Android developer — secure Next.js apps, realtime products and Android apps.",
};

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: pageAlternates(`${SITE_URL}/`),
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/`,
    siteName: "synax.me",
    type: "website",
    images: [ogImage(OG)],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [ogImageUrl(OG)],
  },
};

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-[640px] lg:max-w-[720px] px-5 pb-24 pt-10 sm:pt-16">
      <HeroContent />
      <StackSection />
      <SocialsSection />
      <SpotlightSection />
      <SocialProofSection />
      <GithubStatsSection />
    </div>
  );
}
