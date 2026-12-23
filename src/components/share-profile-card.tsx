"use client";

/**
 * "Share profile" — footer dialog (trigger in site-footer.tsx) that previews
 * the portrait share card rendered by /api/share-card and offers the ways to
 * pass it on: download the PNG, copy the link, native share sheet (where
 * available), or post to X / LinkedIn / WhatsApp. The card image only loads
 * once the dialog opens, so it costs nothing on normal page views.
 */

import { useEffect, useState, useSyncExternalStore } from "react";

import { Dialog } from "@base-ui/react/dialog";
import { Check, Copy, Download, MessageCircle, Share2, X } from "lucide-react";

import { LinkedinIcon, XIcon } from "@/components/icons";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SITE_URL = "https://synax.me";
const SHARE_TEXT =
  "Ayush Choudhary — full-stack web & Android developer in New Delhi, building CampusZen, Kivo and Codingo:";
const CARD_URL = "/api/share-card";

const SHARE_TARGETS = [
  {
    label: "X",
    href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(SHARE_TEXT)}&url=${encodeURIComponent(SITE_URL)}`,
    Icon: XIcon,
  },
  {
    label: "LinkedIn",
    href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(SITE_URL)}`,
    Icon: LinkedinIcon,
  },
  {
    label: "WhatsApp",
    href: `https://wa.me/?text=${encodeURIComponent(`${SHARE_TEXT} ${SITE_URL}`)}`,
    Icon: MessageCircle,
  },
] as const;

const noopSubscribe = () => () => {};

export function ShareProfileCard() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [cardLoaded, setCardLoaded] = useState(false);
  // false during SSR/hydration, real capability on the client — no mismatch.
  const canNativeShare = useSyncExternalStore(
    noopSubscribe,
    () => typeof navigator !== "undefined" && "share" in navigator,
    () => false,
  );

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  async function copyLink() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(SITE_URL);
      ok = true;
    } catch {
      // Fallback for contexts where the async Clipboard API is denied.
      const ta = document.createElement("textarea");
      ta.value = SITE_URL;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      } finally {
        ta.remove();
      }
    }
    setCopied(ok);
  }

  async function nativeShare() {
    try {
      await navigator.share({ title: "Ayush Choudhary — synax.me", text: SHARE_TEXT, url: SITE_URL });
    } catch {
      // User dismissed the sheet.
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={(next) => { setOpen(next); if (!next) setCardLoaded(false); }}>
      <Dialog.Trigger className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
        <Share2 aria-hidden="true" />
        Share profile
      </Dialog.Trigger>

      <Dialog.Portal>
        {/* z-50: the layout shell is `relative z-10`, which would paint over the portal. */}
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/70" />
        <Dialog.Viewport className="pointer-events-none fixed inset-0 z-50 flex overflow-y-auto p-4">
          <Dialog.Popup className="pointer-events-auto m-auto w-full max-w-[440px] rounded-lg border border-border bg-surface p-6 text-foreground">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[0.6875rem] font-medium tracking-[0.16em] text-accent uppercase">
                  Share profile
                </p>
                <Dialog.Title className="font-display mt-2 text-[1.375rem] leading-tight font-medium">
                  Pass it on
                </Dialog.Title>
                <Dialog.Description className="mt-1.5 text-[0.875rem] leading-relaxed text-muted-foreground">
                  Send the link, or save the card and post it anywhere.
                </Dialog.Description>
              </div>
              <Dialog.Close
                aria-label="Close"
                className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors duration-150 hover:border-accent/50 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:outline-none"
              >
                <X className="size-4" aria-hidden="true" />
              </Dialog.Close>
            </div>

            {/* Card preview — 1080×1350 portrait, shown at dialog width. */}
            <div className="relative mx-auto mt-6 aspect-[4/5] w-full max-w-[230px] overflow-hidden rounded-lg border border-border bg-raised">
              {!cardLoaded && (
                <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                  <span className="size-full animate-pulse bg-raised" />
                  <span className="absolute font-mono text-[0.6875rem] tracking-[0.16em] text-faint uppercase">
                    Rendering card…
                  </span>
                </div>
              )}
              {open && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={CARD_URL}
                  alt="Ayush Choudhary profile card — full-stack web & Android developer in New Delhi, synax.me"
                  className={cn(
                    "size-full object-cover transition-opacity duration-150",
                    cardLoaded ? "opacity-100" : "opacity-0",
                  )}
                  onLoad={() => setCardLoaded(true)}
                />
              )}
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={`${CARD_URL}?download=1`}
                download="ayush-profile-card.png"
                className={cn(buttonVariants({ variant: "default", size: "lg" }), "w-full")}
              >
                <Download aria-hidden="true" />
                Download PNG
              </a>

              <div className="flex gap-2.5">
                <Button type="button" variant="outline" size="lg" className="flex-1" onClick={copyLink}>
                  {copied ? (
                    <Check aria-hidden="true" className="text-accent" />
                  ) : (
                    <Copy aria-hidden="true" />
                  )}
                  {copied ? "Copied" : "Copy link"}
                </Button>
                {canNativeShare && (
                  <Button type="button" variant="outline" size="lg" className="flex-1" onClick={nativeShare}>
                    <Share2 aria-hidden="true" />
                    Share…
                  </Button>
                )}
              </div>

              <p className="mt-1 truncate text-center font-mono text-[0.75rem] text-faint" aria-hidden="true">
                {SITE_URL}
              </p>

              <div className="mt-1 grid grid-cols-3 gap-2.5">
                {SHARE_TARGETS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Share on ${label}`}
                    className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full")}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
