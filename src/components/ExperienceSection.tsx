"use client";

import { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  Award,
  Briefcase,
  Building2,
  Calendar,
  ChevronDown,
  GraduationCap,
  MapPin,
  Trophy,
} from "lucide-react";
import {
  EDUCATION,
  EXPERIENCE_CATEGORIES,
  EXPERIENCES,
  type ExperienceCategory,
  type ExperienceItem,
} from "@/data/portfolio";
import { pickText, UI_COPY } from "@/data/translations";
import { useLanguage } from "@/components/LanguageProvider";
import {
  EASE_EDITORIAL,
  Reveal,
  SPRING_SNAPPY,
} from "@/components/MotionPrimitives";

function CategoryIcon({ category }: { category: ExperienceItem["category"] }) {
  switch (category) {
    case "Kerja":
      return <Briefcase className="h-4 w-4" />;
    case "Magang":
      return <Building2 className="h-4 w-4" />;
    case "Pelatihan":
      return <Award className="h-4 w-4" />;
  }
}

export function ExperienceSection() {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale].experience;

  const [activeCategory, setActiveCategory] =
    useState<ExperienceCategory>("All");
  const [expandedId, setExpandedId] = useState<string | null>(
    EXPERIENCES[0]?.id ?? null
  );

  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 65%"],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const filteredExperiences = useMemo(() => {
    if (activeCategory === "All") return EXPERIENCES;
    return EXPERIENCES.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(() => {
    const map: Record<ExperienceCategory, number> = {
      All: EXPERIENCES.length,
      Kerja: 0,
      Magang: 0,
      Pelatihan: 0,
    };
    for (const item of EXPERIENCES) {
      map[item.category] += 1;
    }
    return map;
  }, []);

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-8 sm:py-20 lg:px-10"
    >
      <Reveal className="flex flex-col gap-6 mb-12">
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
        <LayoutGroup id="experience-filters">
          <div className="w-full max-w-full overflow-x-auto no-scrollbar rounded-full border editorial-hairline bg-tinted p-1.5 sm:w-fit">
            <div
              role="tablist"
              aria-label="Filter experience by category"
              className="inline-flex w-max flex-nowrap items-center gap-1"
            >
              {EXPERIENCE_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    id={`exp-filter-${category.toLowerCase()}`}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(category);
                      const firstMatch =
                        category === "All"
                          ? EXPERIENCES[0]
                          : EXPERIENCES.find((e) => e.category === category);
                      if (firstMatch) setExpandedId(firstMatch.id);
                    }}
                    className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition-colors duration-200 cursor-pointer sm:px-4 sm:text-sm ${
                      isActive
                        ? "text-white"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-exp-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 z-0 rounded-full bg-accent shadow-xs"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span>{copy.categories[category]}</span>
                      <span
                        className={`font-secondary text-[11px] tabular-nums ${
                          isActive ? "opacity-85" : "text-ink-muted"
                        }`}
                      >
                        {counts[category]}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </LayoutGroup>
      </Reveal>

      {/* Scroll-Drawn Animated Vertical Timeline */}
      <div ref={timelineRef} className="relative pl-8 sm:pl-12">
        {/* Static subtle rail */}
        <div
          aria-hidden="true"
          className="absolute left-3.5 top-2 bottom-2 w-[2px] rounded-full bg-subtle sm:left-5"
        />
        {/* Animated royal-blue scroll progress rail */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: lineScaleY }}
          className="absolute left-3.5 top-2 bottom-2 w-[2px] origin-top rounded-full bg-accent sm:left-5"
        />

        <motion.div layout className="flex flex-col gap-5">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredExperiences.map((item, idx) => {
              const isExpanded = expandedId === item.id;
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -16, y: 14 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  exit={{ opacity: 0, x: 16, scale: 0.98 }}
                  transition={{
                    layout: { duration: 0.35, ease: EASE_EDITORIAL },
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: EASE_EDITORIAL,
                  }}
                  className="relative"
                >
                  {/* Animated Timeline Node */}
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                    className={`absolute -left-[2.15rem] top-6 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors duration-300 sm:-left-[3.05rem] sm:h-10 sm:w-10 ${
                      isExpanded
                        ? "border-accent bg-accent text-white shadow-[0_0_0_5px_var(--accent-soft)]"
                        : "border-accent/40 bg-surface text-accent"
                    }`}
                    aria-hidden="true"
                  >
                    <CategoryIcon category={item.category} />
                  </motion.span>

                  {/* Timeline Card */}
                  <div className="editorial-card overflow-hidden rounded-3xl">
                    <button
                      id={`exp-toggle-${item.id}`}
                      type="button"
                      onClick={() => handleToggle(item.id)}
                      aria-expanded={isExpanded}
                      className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-accent-soft px-3 py-0.5 font-secondary text-xs font-semibold text-accent">
                            {pickText(item.categoryLabel, locale)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-secondary text-xs tabular-nums text-ink-muted">
                            <Calendar className="h-3.5 w-3.5 text-accent" />
                            {pickText(item.period, locale)}
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                          {pickText(item.role, locale)}
                        </h3>

                        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 font-secondary text-xs text-ink-secondary sm:text-sm">
                          <span className="font-medium text-ink-secondary">
                            {pickText(item.organization, locale)}
                          </span>
                          <span className="inline-flex items-center gap-1 text-ink-muted">
                            <MapPin className="h-3.5 w-3.5" />
                            {pickText(item.location, locale)}
                          </span>
                        </div>
                      </div>

                      <motion.span
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                        className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tinted text-ink-secondary"
                        aria-hidden="true"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          key="details"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                          className="overflow-hidden"
                        >
                          <div className="border-t editorial-hairline px-5 pt-4 pb-6 sm:px-6">
                            <p className="font-secondary text-sm leading-relaxed text-ink-secondary">
                              {pickText(item.summary, locale)}
                            </p>

                            <ul className="mt-3.5 space-y-2">
                              {item.highlights.map((point, pointIdx) => (
                                <li
                                  key={`${item.id}-pt-${pointIdx}`}
                                  className="flex items-start gap-2.5 font-secondary text-sm leading-relaxed text-ink-secondary"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                                  />
                                  <span>{pickText(point, locale)}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-4 flex flex-wrap items-center gap-1.5">
                              {item.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="rounded-full bg-tinted px-3 py-1 font-secondary text-[11px] font-medium text-ink-secondary"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Education Showcase */}
      <Reveal delay={0.08} className="mt-14">
        <div id="education" className="mb-6">
          <p className="font-secondary text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            {copy.educationEyebrow}
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            {copy.educationHeading}
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {EDUCATION.map((edu) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
              className="editorial-card group relative overflow-hidden rounded-3xl p-6 sm:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.55)]"
                    aria-hidden="true"
                  >
                    <GraduationCap className="h-6 w-6" />
                  </span>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-0.5 font-secondary text-xs font-semibold text-accent">
                        <Trophy className="h-3.5 w-3.5" />
                        {pickText(edu.honorsBadge, locale)}
                      </span>
                      <span className="inline-flex items-center gap-1 font-secondary text-xs tabular-nums text-ink-muted">
                        <Calendar className="h-3.5 w-3.5 text-accent" />
                        {pickText(edu.period, locale)}
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                      {pickText(edu.institution, locale)}
                    </h4>

                    <p className="mt-1 font-secondary text-sm font-medium text-ink-secondary sm:text-base">
                      {pickText(edu.degree, locale)}
                    </p>

                    <p className="mt-1 inline-flex items-center gap-1 font-secondary text-xs text-ink-muted">
                      <MapPin className="h-3.5 w-3.5" />
                      {pickText(edu.location, locale)}
                    </p>
                  </div>
                </div>

                {/* Highlighted GPA Pill */}
                <div className="flex shrink-0 flex-row items-baseline gap-2 rounded-2xl border editorial-hairline bg-tinted px-4 py-3 sm:flex-col sm:items-end sm:gap-0.5">
                  <span className="font-secondary text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    {copy.gpaLabel}
                  </span>
                  <span className="font-display text-2xl font-bold tracking-tight tabular-nums text-accent">
                    {edu.gpa}
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-2 border-t editorial-hairline pt-5">
                {edu.highlights.map((point, idx) => (
                  <li
                    key={`${edu.id}-hl-${idx}`}
                    className="flex items-start gap-2.5 font-secondary text-sm leading-relaxed text-ink-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{pickText(point, locale)}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
