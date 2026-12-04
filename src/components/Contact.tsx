"use client";

import { useState } from "react";
import { contact } from "@/data/portfolioData";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; fail silently.
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
      <div className="rounded-xl border border-sand-border bg-sand p-8 text-center shadow-card sm:p-12">
        <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
          Get In Touch
        </p>
        <h2 className="mx-auto mt-3 max-w-xl text-2xl font-semibold text-charcoal sm:text-3xl">
          {contact.callToAction}
        </h2>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 rounded-md bg-forest px-5 py-3 font-mono text-sm text-cream transition-colors hover:bg-terracotta"
          >
            {contact.email}
            <span className="text-xs opacity-80">
              {copied ? "✓ Copied" : "Copy"}
            </span>
          </button>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          {contact.socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-charcoal transition-colors hover:text-forest"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>

      {copied && (
        <div className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-md border border-sand-border bg-charcoal px-4 py-2 font-mono text-xs text-cream shadow-card">
          Email copied to clipboard
        </div>
      )}
    </section>
  );
}
