"use client";

import { ArrowUp } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t editorial-hairline bg-canvas">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-8 sm:flex-row sm:px-8 lg:px-10">
        <div className="text-center sm:text-left">
          <p className="font-display text-base font-semibold italic text-ink">
            {PROFILE.shortName}
          </p>
          <p className="mt-0.5 text-xs text-ink-muted">
            {PROFILE.name} &middot; Built with Next.js, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-5"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-xs font-medium text-ink-muted transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          id="back-to-top-btn"
          type="button"
          onClick={scrollToTop}
          className="group inline-flex items-center gap-1.5 rounded-full border editorial-hairline bg-surface px-4 py-2 text-xs font-semibold text-ink-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent cursor-pointer"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
