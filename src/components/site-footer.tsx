import ParticleText from "@/components/ParticleText";
import { ShareProfileCard } from "@/components/share-profile-card";
import { SocialLinks } from "@/components/social-links";
import { ViewCounter } from "@/components/view-counter";
import { getViewCount } from "@/lib/view-counter";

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
        <SocialLinks />
        <ViewCounter initialViews={views} />
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
          <p className="text-[0.8125rem] text-faint">
            © {new Date().getFullYear()} Ayush · Built with Next.js, Tailwind &
            shadcn/ui
          </p>
          <ShareProfileCard />
        </div>
      </div>
    </footer>
  );
}