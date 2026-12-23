/**
 * "Socials" section for the home page (under Stack) — a dashed-frame grid
 * of profile cells: bordered icon tile, name, and handle below it. One
 * column on mobile, two from `sm` up. The whole cell is the link (new tab;
 * Email is mailto). Cells without `href` are placeholders — muted,
 * non-link "Coming soon" tiles, same convention as `socials.ts`. Add a
 * real handle + href to a cell here to make it live; nothing else changes.
 */

import { Mail, MessageCircle } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

import {
  DiscordIcon,
  GithubIcon,
  PeerlistIcon,
  XIcon,
} from "@/components/icons";
import { OWNER, WHATSAPP_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

type SocialCell = {
  label: string;
  handle: string;
  /** Omit for a placeholder cell (renders muted, not a link). */
  href?: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const CELLS: SocialCell[] = [
  { label: "GitHub", handle: "@user-synax", href: "https://github.com/user-synax", icon: GithubIcon },
  { label: "X (Twitter)", handle: "@user_synax", href: "https://x.com/user_synax", icon: XIcon },
  { label: "Peerlist", handle: "@usersynax", href: "https://peerlist.io/usersynax", icon: PeerlistIcon },
  { label: "Discord", handle: "@user-synax", href: "https://discord.com/users/1159346572195274842", icon: DiscordIcon },
  { label: "Email", handle: OWNER.email, href: `mailto:${OWNER.email}`, icon: Mail },
  { label: "WhatsApp", handle: OWNER.phoneDisplay, href: WHATSAPP_URL, icon: MessageCircle },
];

function CellBody({ cell }: { cell: SocialCell }) {
  const Icon = cell.icon;
  const placeholder = !cell.href;
  return (
    <>
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface transition-colors duration-150",
          placeholder ? "text-faint" : "text-zinc-200 group-hover:text-accent",
        )}
      >
        <Icon className="size-5" />
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span
          className={cn(
            "text-sm leading-tight font-medium",
            placeholder ? "text-faint" : "text-foreground",
          )}
        >
          {cell.label}
        </span>
        <span className="truncate font-mono text-[0.75rem] leading-tight text-muted-foreground">
          {cell.handle}
          {placeholder && <span className="sr-only"> (coming soon)</span>}
        </span>
      </span>
    </>
  );
}

export function SocialsSection() {
  return (
    <section aria-label="Socials" className="mt-16">
      <div className="-mx-5 mb-4 border-y border-dashed border-border px-5 py-3">
        <h2 className="text-[1.0625rem] font-semibold tracking-tight text-foreground">Socials</h2>
      </div>
      <div className="grid overflow-hidden rounded-lg border border-dashed border-border sm:grid-cols-2">
        {CELLS.map((cell) => {
          const cellClass =
            "flex min-w-0 items-center gap-3 border-b border-dashed border-border px-4 py-4 sm:[&:nth-child(odd)]:border-r";
          if (!cell.href) {
            return (
              <div key={cell.label} aria-disabled="true" className={cn(cellClass, "cursor-not-allowed")}>
                <CellBody cell={cell} />
              </div>
            );
          }
          const external = /^https?:\/\//.test(cell.href);
          return (
            <a
              key={cell.label}
              href={cell.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              aria-label={`${cell.label} — ${cell.handle}`}
              className={cn(
                cellClass,
                "group transition-colors duration-150 hover:bg-surface focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-inset focus-visible:outline-none",
              )}
            >
              <CellBody cell={cell} />
            </a>
          );
        })}
      </div>
    </section>
  );
}
