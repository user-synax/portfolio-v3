import Link from "next/link";

import ParticleText from "@/components/ParticleText";
import { ShareProfileCard } from "@/components/share-profile-card";
import { SocialLinks } from "@/components/social-links";
import { ViewCounter } from "@/components/view-counter";
import { OWNER, WHATSAPP_URL } from "@/lib/site";
import { getViewCount } from "@/lib/view-counter";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export async function SiteFooter() {
  const views = await getViewCount();

  return (
    <footer className="relative z-10 border-t border-border">
      <div className="mx-auto flex w-full max-w-[640px] lg:max-w-[720px] flex-col gap-4 px-5 py-8">
        <div className="font-display">
          {/* Canvas can't resolve CSS vars — #e8b34b is the design.md accent. */}
          <ParticleText
            text="Ayush Developer"
            fontWeight={500}
            highlightColor="#e8b34b"
            style={{ minHeight: 180 }}
            intro="rain"
            shape="circle"
            glow={true}
          />
        </div>
        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-4 gap-y-2"
        >
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[0.8125rem] text-muted-foreground transition-colors duration-150 hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SocialLinks />
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="underline-slide text-[0.8125rem] text-muted-foreground transition-colors duration-150 hover:text-accent"
          >
            Open to freelance · WhatsApp {OWNER.phoneDisplay}
          </a>
        </div>
        <ViewCounter initialViews={views} />
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
          <p className="text-[0.8125rem] text-faint">
            © {new Date().getFullYear()} Ayush Choudhary · Built with Next.js,
            Tailwind &amp; shadcn/ui
          </p>
          <ShareProfileCard />
        </div>
      </div>
    </footer>
  );
}
