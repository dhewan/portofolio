"use client";

import { useState } from "react";
import { profile, navLinks } from "@/data/portfolioData";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sand-border bg-cream/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="font-mono text-sm font-semibold tracking-wide text-charcoal"
        >
          {profile.initials}
          <span className="text-terracotta">.</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-slate transition-colors hover:text-forest"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-charcoal/10 bg-forest px-4 py-2 font-mono text-xs font-medium text-cream transition-colors hover:bg-terracotta"
          >
            Resume / CV
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="h-0.5 w-6 bg-charcoal" />
          <span className="h-0.5 w-6 bg-charcoal" />
          <span className="h-0.5 w-4 bg-charcoal" />
        </button>
      </nav>

      {open && (
        <div className="border-t border-sand-border bg-cream px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block text-sm text-slate transition-colors hover:text-forest"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-md bg-forest px-4 py-2 font-mono text-xs font-medium text-cream"
              >
                Resume / CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
