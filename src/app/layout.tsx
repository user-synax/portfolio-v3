import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

import "./globals.css";
import { JsonLd } from "@/components/json-ld";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageTransition } from "@/components/page-transition";
import DotGrid from "@/components/DotGrid";
import { ogImage, ogImageUrl, pageAlternates } from "@/lib/metadata";
import { PERSON_JSON_LD, WEBSITE_JSON_LD } from "@/lib/schema";
import { OWNER, SITE_URL } from "@/lib/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const DEFAULT_TITLE =
  "Ayush Choudhary — Freelance full-stack & Android developer";
const DEFAULT_DESCRIPTION =
  "Freelance full-stack web and Android developer in New Delhi. Ayush Choudhary builds secure Next.js apps, realtime products and Android apps.";
const DEFAULT_OG = {
  eyebrow: "Portfolio · New Delhi",
  title: "Ayush Choudhary",
  subtitle:
    "Freelance full-stack web & Android developer — secure Next.js apps, realtime products and Android apps.",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "synax.me",
  title: {
    default: DEFAULT_TITLE,
    template: "%s — Ayush Choudhary",
  },
  description: DEFAULT_DESCRIPTION,
  authors: [{ name: OWNER.name, url: SITE_URL }],
  creator: OWNER.name,
  publisher: OWNER.name,
  keywords: [
    "Ayush Choudhary",
    "freelance Next.js developer",
    "full-stack developer Delhi",
    "Android developer India",
    "application security",
    "realtime web apps",
  ],
  alternates: pageAlternates(`${SITE_URL}/`),
  openGraph: {
    type: "website",
    siteName: "synax.me",
    url: SITE_URL,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [ogImage(DEFAULT_OG)],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@user_synax",
    images: [ogImageUrl(DEFAULT_OG)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${GeistSans.variable} ${GeistMono.variable} ${fraunces.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <DotGrid
          dpr={undefined}
          activeColor="#e8b34b"
          style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
        />
        <JsonLd data={[PERSON_JSON_LD, WEBSITE_JSON_LD]} />
        {/* Persistent shell — stays mounted across route changes, only the
            main content area transitions (see page-transition.tsx). */}
        <div className="relative z-10 mx-auto flex w-full max-w-[640px] lg:max-w-[720px] flex-1 flex-col border-x border-border bg-black">
          <SiteHeader />
          <PageTransition>{children}</PageTransition>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
