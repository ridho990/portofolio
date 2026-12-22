"use client";

import { NAV_ITEMS, PROFILE } from "@/data/portfolio";
import { UI_COPY } from "@/data/translations";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const { locale } = useLanguage();
  const navCopy = UI_COPY[locale].nav;
  const footerCopy = UI_COPY[locale].footer;

  return (
    <footer className="w-full border-t editorial-hairline bg-canvas">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-8 sm:flex-row sm:px-8 lg:px-10">
        <div className="text-center sm:text-left">
          <p className="font-display text-base font-semibold italic text-ink">
            {PROFILE.shortName}
          </p>
          <p className="mt-0.5 font-secondary text-xs text-ink-muted">
            {PROFILE.name} &middot; {footerCopy.builtWith}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-5 sm:justify-end"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="font-secondary text-xs font-medium text-ink-muted transition-colors hover:text-accent"
            >
              {navCopy[item.key]}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
