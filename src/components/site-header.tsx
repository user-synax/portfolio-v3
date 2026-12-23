"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function NavLink({
  label,
  href,
  onClick,
  className,
  style,
}: {
  label: string;
  href: string;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}) {
  const pathname = usePathname();
  const active =
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onClick}
      style={style}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-md px-2.5 py-1 text-sm transition-colors duration-150",
        active
          ? "bg-accent-soft font-medium text-accent"
          : "text-muted-foreground hover:text-foreground",
        className,
      )}
    >
      {label}
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-[640px] items-center justify-between px-5 lg:max-w-[720px]">
        <Link
          href="/"
          onClick={close}
          className="font-display text-lg font-medium tracking-tight transition-colors duration-150 hover:text-accent"
        >
          Ayush
        </Link>

        {/* Desktop nav — five links fit from sm up. */}
        <nav className="hidden items-center gap-1 sm:flex" aria-label="Main">
          {navItems.map((item) => (
            <NavLink key={item.href} {...item} />
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex size-8 items-center justify-center rounded-md border border-border text-foreground transition-colors duration-150 hover:border-accent/50 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:outline-none sm:hidden"
        >
          <span
            className={cn(
              "flex transition-transform duration-150 ease-out motion-reduce:transition-none",
              open && "rotate-90",
            )}
          >
            {open ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
          </span>
        </button>
      </div>

      {/* Mobile menu — grid-rows animation + staggered links; inert when closed
          so hidden links stay out of the tab order and accessibility tree. */}
      <div
        id="mobile-nav"
        className={cn(
          "grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none sm:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <nav aria-label="Mobile" inert={!open} className="overflow-hidden">
          <ul className="flex flex-col gap-1 border-t border-border px-5 py-3">
            {navItems.map((item, i) => (
              <li key={item.href}>
                <NavLink
                  {...item}
                  onClick={close}
                  style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
                  className={cn(
                    "block px-2.5 py-2.5 transition-all duration-150 motion-reduce:transition-none motion-reduce:transform-none",
                    open ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
                  )}
                />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
