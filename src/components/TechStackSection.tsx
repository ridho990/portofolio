"use client";

import { useState } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { PenTool } from "lucide-react";
import {
  siBootstrap,
  siCss,
  siExpo,
  siFramer,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siNuxt,
  siPhp,
  siReact,
  siScrumalliance,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons";
import {
  TECH_CATEGORIES,
  TECH_STACK_ROW_1,
  TECH_STACK_ROW_2,
  type TechCategory,
  type TechItem,
} from "@/data/portfolio";
import { UI_COPY } from "@/data/translations";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal, SPRING_SNAPPY } from "@/components/MotionPrimitives";

interface BrandLogoSpec {
  icon: SimpleIcon;
  brandColor?: string;
  adaptInk?: boolean;
}

const BRAND_LOGOS: Record<string, BrandLogoSpec> = {
  nextjs: { icon: siNextdotjs, adaptInk: true },
  nuxt: { icon: siNuxt, brandColor: "#00DC82" },
  vuejs: { icon: siVuedotjs, brandColor: "#4FC08D" },
  react: { icon: siReact, brandColor: "#0EA5E9" },
  "react-native": { icon: siReact, brandColor: "#0284C7" },
  expo: { icon: siExpo, adaptInk: true },
  typescript: { icon: siTypescript, brandColor: "#3178C6" },
  javascript: { icon: siJavascript, brandColor: "#EAB308" },
  tailwind: { icon: siTailwindcss, brandColor: "#06B6D4" },
  html5: { icon: siHtml5, brandColor: "#E34F26" },
  css3: { icon: siCss, brandColor: "#2563EB" },
  bootstrap: { icon: siBootstrap, brandColor: "#2563EB" },
  "framer-motion": { icon: siFramer, brandColor: "#0055FF" },
  php: { icon: siPhp, brandColor: "#4F6D9A" },
  nodejs: { icon: siNodedotjs, brandColor: "#16A34A" },
  git: { icon: siGit, brandColor: "#F05032" },
  github: { icon: siGithub, adaptInk: true },
  vercel: { icon: siVercel, adaptInk: true },
  scrum: { icon: siScrumalliance, brandColor: "#009FDA" },
};

function FigmaLogo() {
  return (
    <svg
      viewBox="0 0 38 57"
      className="h-5 w-5"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z"
        fill="#1ABCFE"
      />
      <path
        d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z"
        fill="#0ACF83"
      />
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
      <path
        d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z"
        fill="#F24E1E"
      />
      <path
        d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z"
        fill="#2563EB"
      />
    </svg>
  );
}

function TechBrandIcon({ item }: { item: TechItem }) {
  if (item.id === "figma") {
    return <FigmaLogo />;
  }

  if (item.id === "uiux") {
    return <PenTool className="h-5 w-5 text-accent" aria-hidden="true" />;
  }

  const spec = BRAND_LOGOS[item.id];
  if (!spec) {
    return (
      <span className="font-display text-xs font-bold text-accent">
        {item.short}
      </span>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-5 w-5 ${spec.adaptInk ? "text-ink" : ""}`}
      fill={spec.adaptInk ? "currentColor" : spec.brandColor ?? `#${spec.icon.hex}`}
      aria-hidden="true"
    >
      <path d={spec.icon.path} />
    </svg>
  );
}

function MarqueeCard({
  item,
  activeCategory,
}: {
  item: TechItem;
  activeCategory: TechCategory;
}) {
  const isHighlighted =
    activeCategory === "All" || item.category === activeCategory;

  return (
    <div
      className={`group editorial-card mx-2.5 flex w-56 shrink-0 items-center gap-3.5 rounded-2xl px-4 py-3.5 transition-all duration-300 sm:w-60 ${
        isHighlighted
          ? "opacity-100 hover:-translate-y-1"
          : "opacity-35 scale-[0.97]"
      }`}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border editorial-hairline bg-tinted transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
        <TechBrandIcon item={item} />
      </span>
      <div className="min-w-0">
        <p className="truncate font-display text-sm font-semibold text-ink">
          {item.name}
        </p>
        <p className="truncate font-secondary text-xs text-ink-muted">
          {item.level}
        </p>
      </div>
    </div>
  );
}

export function TechStackSection() {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale].tech;
  const [activeCategory, setActiveCategory] = useState<TechCategory>("All");

  const row1Items = [...TECH_STACK_ROW_1, ...TECH_STACK_ROW_1];
  const row2Items = [...TECH_STACK_ROW_2, ...TECH_STACK_ROW_2];

  return (
    <section
      id="tech-stack"
      className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-8 sm:py-20 lg:px-10"
    >
      <Reveal className="flex flex-col gap-6 mb-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-secondary text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {copy.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-ink sm:text-4xl">
              {copy.heading}
            </h2>
          </div>
          <p className="max-w-md font-secondary text-sm leading-relaxed text-ink-secondary">
            {copy.subtitle}
          </p>
        </div>

        {/* Single-row sleek pill bar (horizontally scrollable on narrow mobile) */}
        <LayoutGroup id="tech-filters">
          <div className="w-full max-w-full overflow-x-auto no-scrollbar rounded-full border editorial-hairline bg-tinted p-1.5 sm:w-fit">
            <div
              role="tablist"
              aria-label="Highlight tech stack by category"
              className="inline-flex w-max flex-nowrap items-center gap-1"
            >
              {TECH_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    id={`tech-filter-${category.toLowerCase()}`}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full px-3.5 py-2 text-xs leading-none font-semibold transition-colors duration-200 cursor-pointer sm:px-4 sm:text-sm sm:leading-none ${
                      isActive
                        ? "text-white"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-tech-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 z-0 rounded-full bg-accent shadow-xs"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {copy.categories[category]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </LayoutGroup>
      </Reveal>

      {/* Dual-Row Seamless Animated Marquee */}
      <div className="marquee-wrapper marquee-mask space-y-4 overflow-hidden py-2">
        <div
          className="animate-marquee-left"
          aria-label="Frontend and styling technologies"
        >
          {row1Items.map((item, idx) => (
            <MarqueeCard
              key={`r1-${item.id}-${idx}`}
              item={item}
              activeCategory={activeCategory}
            />
          ))}
        </div>

        <div
          className="animate-marquee-right"
          aria-label="Design and tooling technologies"
        >
          {row2Items.map((item, idx) => (
            <MarqueeCard
              key={`r2-${item.id}-${idx}`}
              item={item}
              activeCategory={activeCategory}
            />
          ))}
        </div>
      </div>

      <p className="mt-4 text-center font-secondary text-xs text-ink-muted">
        {copy.hint}
      </p>
    </section>
  );
}
