"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";
import { UI_COPY } from "@/data/translations";
import { useTheme } from "@/components/ThemeProvider";
import { useLanguage, type Locale } from "@/components/LanguageProvider";
import { EASE_EDITORIAL, SPRING_SNAPPY } from "@/components/MotionPrimitives";

const LOCALES: { id: Locale; label: string }[] = [
  { id: "en", label: "EN" },
  { id: "id", label: "ID" },
];

export function Navbar() {
  const { theme, mounted, toggleTheme } = useTheme();
  const { locale, setLocale } = useLanguage();
  const copy = UI_COPY[locale].nav;

  const [activeId, setActiveId] = useState<string>(NAV_ITEMS[0].id);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 12);

      if (y < 80) {
        setActiveId(NAV_ITEMS[0].id);
        return;
      }

      const docHeight = document.documentElement.scrollHeight;
      if (y + window.innerHeight >= docHeight - 60) {
        setActiveId(NAV_ITEMS[NAV_ITEMS.length - 1].id);
        return;
      }

      const triggerOffset = Math.min(window.innerHeight * 0.35, 280);
      let current = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerOffset) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header
      id="navbar"
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-canvas/88 backdrop-blur-md border-b editorial-hairline shadow-[0_6px_24px_-14px_rgba(37,99,235,0.18)]"
          : "bg-canvas/75 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      {/* Top scroll reading progress bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-accent"
        aria-hidden="true"
      />

      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-8 lg:px-10">
        {/* Stylized Editorial Brand */}
        <a
          id="brand-logo"
          href="#welcome-section"
          onClick={() => handleNavClick("welcome-section")}
          className="group flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
        >
          <span className="font-display text-xl font-semibold italic tracking-tight text-ink transition-colors group-hover:text-accent">
            {PROFILE.shortName}
          </span>
        </a>

        {/* Centered Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                id={`nav-link-${item.id}`}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3.5 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                  isActive
                    ? "text-accent"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-indicator"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 z-0 rounded-full bg-subtle"
                  />
                )}
                <span className="relative z-10">{copy[item.key]}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Language Toggle + Theme Toggle + Royal Blue CTA */}
        <div className="flex items-center gap-2">
          {/* Bilingual EN / ID Pill Switcher */}
          <LayoutGroup id="lang-switcher">
            <div
              role="group"
              aria-label="Switch language"
              className="inline-flex items-center rounded-full border editorial-hairline bg-surface p-0.5"
            >
              {LOCALES.map((item) => {
                const isActive = locale === item.id;
                return (
                  <button
                    key={item.id}
                    id={`lang-toggle-${item.id}`}
                    type="button"
                    onClick={() => setLocale(item.id)}
                    aria-pressed={isActive}
                    className={`relative rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? "text-white"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-lang-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 z-0 rounded-full bg-accent"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <button
            id="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted
                ? theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
                : "Toggle color theme"
            }
            className="relative flex h-9 w-9 items-center justify-center rounded-full border editorial-hairline bg-surface text-ink hover:bg-subtle transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mounted && theme === "dark" ? (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: -60, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 60, scale: 0.7 }}
                  transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                  className="flex items-center justify-center"
                >
                  <Sun className="h-4 w-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: 60, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -60, scale: 0.7 }}
                  transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                  className="flex items-center justify-center"
                >
                  <Moon className="h-4 w-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <a
            id="nav-cta-contact"
            href="#contact"
            onClick={() => handleNavClick("contact")}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-accent px-5 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            {copy.cta}
          </a>

          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full border editorial-hairline bg-surface text-ink hover:bg-subtle transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            className="overflow-hidden border-t editorial-hairline bg-canvas/95 backdrop-blur-md lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: idx * 0.035,
                      duration: 0.24,
                      ease: EASE_EDITORIAL,
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-subtle text-accent"
                        : "text-ink-secondary hover:bg-tinted hover:text-ink"
                    }`}
                  >
                    <span>{copy[item.key]}</span>
                    <span className="font-secondary text-xs tabular-nums text-ink-muted">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
              <a
                href="#contact"
                onClick={() => handleNavClick("contact")}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white"
              >
                {copy.cta}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
