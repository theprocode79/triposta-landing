"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/packages", label: "Packages" },
  { href: "/packages?destination=Thailand", label: "Thailand" },
  { href: "/packages?destination=Vietnam", label: "Vietnam" },
  { href: "/packages?destination=Bali", label: "Bali" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-deep-950/80 backdrop-blur-xl">
      <div className="section-pad mx-auto flex max-w-7xl items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-white">
          Triposta
          <span className="chip !py-0.5 !text-[10px]">Asia Getaways</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="text-sm font-medium text-white/75 transition-colors hover:text-gold-400"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="btn-primary hidden !px-5 !py-2.5 text-sm md:inline-flex">
          Plan My Trip
        </Link>

        <button
          className="text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-deep-950 md:hidden">
          <div className="flex flex-col gap-1 px-6 py-4">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2.5 text-sm font-medium text-white/80 hover:bg-white/5"
              >
                {l.label}
              </Link>
            ))}
            <Link href="/contact" className="btn-primary mt-2 !py-2.5 text-sm" onClick={() => setOpen(false)}>
              Plan My Trip
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
