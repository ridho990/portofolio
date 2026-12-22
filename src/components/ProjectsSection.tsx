"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, Building2, Eye, Lock, Monitor, X } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { pickText, UI_COPY } from "@/data/translations";
import { useLanguage } from "@/components/LanguageProvider";
import {
  EASE_EDITORIAL,
  Reveal,
  SPRING_SNAPPY,
} from "@/components/MotionPrimitives";

export function ProjectsSection() {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale].projects;

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      All: PROJECTS.length,
      Mobile: 0,
      Industry: 0,
      Redesign: 0,
      Cloning: 0,
      Slicing: 0,
      Submission: 0,
      "UI/UX": 0,
    };
    for (const project of PROJECTS) {
      counts[project.category] += 1;
    }
    return counts;
  }, []);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-8 lg:px-10"
    >
      <div className="sky-wash-band overflow-hidden rounded-[2rem] border editorial-hairline px-5 py-12 sm:px-10 sm:py-16 lg:px-12">
        <Reveal className="flex flex-col gap-6 mb-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="font-secondary text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {copy.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-4xl">
                {copy.heading}
              </h2>
            </div>

            <p className="max-w-md font-secondary text-sm leading-relaxed text-ink-secondary">
              {copy.subtitle}
            </p>
          </div>

          {/* Single-row sleek pill bar (horizontally scrollable on narrow mobile) */}
          <LayoutGroup id="project-filters">
            <div className="w-full max-w-full overflow-x-auto no-scrollbar rounded-full border editorial-hairline bg-surface/92 p-1.5 backdrop-blur-sm sm:w-fit">
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="inline-flex w-max flex-nowrap items-center gap-1"
              >
                {PROJECT_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      id={`filter-${category.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition-colors duration-200 cursor-pointer sm:text-sm ${
                        isActive
                          ? "text-white"
                          : "text-ink-secondary hover:text-ink"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="active-category-pill"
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
                          {categoryCounts[category]}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </LayoutGroup>
        </Reveal>

        {/* Reference-Style 2-Column Visual Showcase Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredProjects.map((project) => {
              const titleText = pickText(project.title, locale);
              const isContainLight = project.imageFit === "contain-light";
              const isContainBlue = project.imageFit === "contain-blue";
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.97 }}
                  transition={{
                    layout: { duration: 0.35, ease: EASE_EDITORIAL },
                    opacity: { duration: 0.25 },
                    y: { duration: 0.35, ease: EASE_EDITORIAL },
                  }}
                  className={`group relative aspect-[16/11] overflow-hidden rounded-3xl border editorial-hairline shadow-[0_14px_34px_-16px_rgba(15,23,42,0.28)] transition-transform duration-300 hover:-translate-y-1 ${
                    isContainLight
                      ? "bg-white"
                      : isContainBlue
                        ? "bg-[#0a62c9]"
                        : "bg-slate-900"
                  }`}
                >
                  {/* Project Image */}
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, 540px"
                    className={`transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
                      isContainLight || isContainBlue
                        ? "object-contain px-10 pt-12 pb-24"
                        : "object-cover object-top"
                    }`}
                  />

                  {/* Bottom Dark Editorial Vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/35 to-slate-950/10 transition-opacity duration-300 group-hover:from-slate-950/95"
                  />

                  {/* Top Action Bar */}
                  <div className="absolute inset-x-3.5 top-3.5 z-10 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
                    <span className="max-w-[56%] truncate whitespace-nowrap rounded-full bg-slate-950/68 px-3 py-1 font-secondary text-[11px] font-medium tabular-nums text-white/95 backdrop-blur-md">
                      {project.index} &middot;{" "}
                      {pickText(project.typeLabel, locale)}
                    </span>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        id={`preview-btn-${project.id}`}
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`${copy.preview} ${titleText}`}
                        className="inline-flex items-center gap-1 rounded-full bg-white/92 px-3 py-1.5 font-display text-xs font-semibold text-slate-900 shadow-sm backdrop-blur-md transition-all duration-200 hover:bg-accent hover:text-white cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>{copy.preview}</span>
                      </button>

                      {project.url ? (
                        <a
                          id={`visit-btn-${project.id}`}
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${copy.openLive}: ${titleText}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/92 text-slate-900 shadow-sm backdrop-blur-md transition-all duration-200 hover:bg-accent hover:text-white"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ) : (
                        <span
                          title={copy.confidentialLabel}
                          aria-label={copy.confidentialLabel}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/70 text-white/90 shadow-sm backdrop-blur-md"
                        >
                          <Lock className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Bottom Editorial Caption Overlay */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="absolute inset-x-0 bottom-0 z-10 flex flex-col p-5 text-left sm:p-6 cursor-pointer focus-visible:outline-none"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-lg font-bold tracking-tight text-white transition-colors group-hover:text-sky-200 sm:text-xl">
                        {titleText}
                      </h3>
                      <span className="shrink-0 font-display text-sm font-semibold tabular-nums text-white/90">
                        {project.year}
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-2 font-secondary text-xs text-slate-200/90">
                      <span>{project.stack.slice(0, 3).join(", ")}</span>
                      {project.confidential && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs">
                          <Lock className="h-2.5 w-2.5" />
                          NDA
                        </span>
                      )}
                      {project.note && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs">
                          <Monitor className="h-2.5 w-2.5" />
                          {project.note}
                        </span>
                      )}
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Quick Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            id="project-preview-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border editorial-hairline bg-surface shadow-2xl"
            >
              {/* Sticky Header */}
              <div className="flex shrink-0 items-center justify-between border-b editorial-hairline px-5 py-3.5 sm:px-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-accent px-2.5 py-0.5 font-display text-xs font-semibold tabular-nums text-white">
                    {selectedProject.period
                      ? pickText(selectedProject.period, locale)
                      : selectedProject.year}
                  </span>
                  <span className="font-secondary text-xs font-medium text-ink-muted sm:text-sm">
                    {pickText(selectedProject.typeLabel, locale)}
                  </span>
                </div>
                <button
                  id="close-project-modal"
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label={copy.close}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border editorial-hairline bg-canvas text-ink-secondary hover:bg-subtle hover:text-ink transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">
                <div
                  className={`relative h-48 w-full overflow-hidden rounded-2xl border editorial-hairline sm:h-64 ${
                    selectedProject.imageFit === "contain-light"
                      ? "bg-white"
                      : selectedProject.imageFit === "contain-blue"
                        ? "bg-[#0a62c9]"
                        : "bg-tinted"
                  }`}
                >
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, 672px"
                    className={
                      selectedProject.imageFit === "contain-light" ||
                      selectedProject.imageFit === "contain-blue"
                        ? "object-contain p-6"
                        : "object-cover object-top"
                    }
                  />
                </div>

                <h3
                  id="modal-project-title"
                  className="mt-4 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl"
                >
                  {pickText(selectedProject.title, locale)}
                </h3>

                {selectedProject.organization && (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 font-secondary text-xs font-medium text-accent">
                    <Building2 className="h-3.5 w-3.5" />
                    <span>
                      {copy.associatedWith} {selectedProject.organization}
                    </span>
                  </p>
                )}

                <p className="mt-2.5 font-secondary text-sm leading-relaxed text-ink-secondary">
                  {pickText(selectedProject.description, locale)}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-tinted px-3 py-1 font-secondary text-xs font-medium text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {selectedProject.confidential && (
                  <p className="mt-4 inline-flex items-center gap-2 rounded-xl border editorial-hairline bg-tinted px-3.5 py-2 font-secondary text-xs text-ink-secondary">
                    <Lock className="h-3.5 w-3.5 shrink-0 text-accent" />
                    <span>{copy.confidentialNote}</span>
                  </p>
                )}
              </div>

              {/* Sticky Footer */}
              <div className="flex shrink-0 flex-wrap items-center justify-end gap-3 border-t editorial-hairline bg-surface px-5 py-3.5 sm:px-6">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full border editorial-hairline bg-canvas px-4 py-2 text-sm font-semibold text-ink-secondary hover:bg-subtle hover:text-ink transition-colors cursor-pointer"
                >
                  {copy.close}
                </button>
                {selectedProject.url ? (
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                  >
                    <span>{copy.openLive}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-tinted px-4 py-2 font-secondary text-xs font-semibold text-ink-muted">
                    <Lock className="h-3.5 w-3.5 text-accent" />
                    {copy.confidentialLabel}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
