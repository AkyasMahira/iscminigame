"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TriangleLogo, UserIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "BUY BONEKA", href: "/buy" },
  { label: "FIND YOUR BONEKA", href: "/find" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const links = NAV_LINKS.map((l) => ({ ...l, active: l.href === pathname }));

  return (
    <header className="fixed inset-x-0 top-0 z-50 glass-nav border-b border-white/5">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <TriangleLogo className="h-8 w-8 drop-shadow-[0_0_10px_rgba(0,240,255,0.6)]" />
          <span className="font-display text-lg font-extrabold tracking-[0.18em] text-white">
            WONLANDIA
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className={cn(
                  "relative font-display text-[11px] font-semibold tracking-[0.2em] text-mist transition-colors hover:text-white",
                  link.active && "text-white",
                )}
              >
                {link.label}
                {link.active && (
                  <span className="absolute -bottom-2 left-0 h-0.5 w-full bg-gold shadow-[0_0_10px_rgba(255,209,102,0.9)]" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden items-center gap-2 border border-white/20 bg-white/5 px-4 py-2 font-display text-[11px] font-semibold tracking-[0.16em] text-white transition-all hover:border-cyber/60 hover:text-cyber hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] sm:flex clip-chamfer-sm"
          >
            <UserIcon className="h-4 w-4" />
            LOGIN
          </Link>

          <Link
            href="/register"
            className="group hidden items-center gap-2 border border-cyber/60 bg-cyber/5 px-4 py-2 font-display text-[11px] font-semibold tracking-[0.16em] text-cyber transition-all hover:bg-cyber/15 hover:shadow-[0_0_20px_rgba(0,240,255,0.45)] sm:flex clip-chamfer-sm"
          >
            <UserIcon className="h-4 w-4" />
            CREATE ACCOUNT
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Buka menu"
            aria-expanded={open}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-cyber/50 bg-cyber/5 text-cyber md:hidden clip-chamfer-sm"
          >
            <span
              className={cn(
                "h-0.5 w-5 bg-current transition-transform",
                open && "translate-y-2 rotate-45",
              )}
            />
            <span className={cn("h-0.5 w-5 bg-current transition-opacity", open && "opacity-0")} />
            <span
              className={cn(
                "h-0.5 w-5 bg-current transition-transform",
                open && "-translate-y-2 -rotate-45",
              )}
            />
          </button>
        </div>
      </nav>

      <div
        className={cn(
          "overflow-hidden border-t border-white/5 bg-night/95 transition-[max-height] duration-300 md:hidden",
          open ? "max-h-72" : "max-h-0",
        )}
      >
        <ul className="flex flex-col gap-1 px-4 py-3">
          {links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "block border-l-2 border-transparent px-3 py-2.5 font-display text-xs font-semibold tracking-[0.18em] text-mist transition-colors hover:text-white",
                  link.active && "border-gold text-white",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="mt-1 flex flex-col gap-2">
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 border border-white/20 bg-white/5 px-4 py-2.5 font-display text-[11px] font-semibold tracking-[0.16em] text-white clip-chamfer-sm"
            >
              <UserIcon className="h-4 w-4" />
              LOGIN
            </Link>
            <Link
              href="/register"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 border border-cyber/60 bg-cyber/5 px-4 py-2.5 font-display text-[11px] font-semibold tracking-[0.16em] text-cyber clip-chamfer-sm"
            >
              <UserIcon className="h-4 w-4" />
              CREATE ACCOUNT
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
