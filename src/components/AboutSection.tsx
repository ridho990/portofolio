"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Download,
  GraduationCap,
  Layers,
  Users,
} from "lucide-react";
import {
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  TECH_STACK_ROW_1,
  TECH_STACK_ROW_2,
} from "@/data/portfolio";
import { pickText, UI_COPY } from "@/data/translations";
import { useLanguage } from "@/components/LanguageProvider";
import { EASE_EDITORIAL, Reveal } from "@/components/MotionPrimitives";

const FOCUS_PILLARS = [
  {
    id: "frontend",
    icon: Code2,
    title: { en: "Frontend Engineering", id: "Frontend Engineering" },
    desc: {
      en: "Next.js, React, Nuxt 3, TypeScript, and clean semantic HTML.",
      id: "Next.js, React, Nuxt 3, TypeScript, dan semantic HTML yang rapi.",
    },
  },
  {
    id: "product",
    icon: Layers,
    title: {
      en: "UI Implementation & SEO",
      id: "Implementasi UI & Optimasi SEO",
    },
    desc: {
      en: "Pixel-accurate slicing, responsive layouts, accessibility, and SEO.",
      id: "Slicing presisi, tata letak responsif, aksesibilitas, dan optimasi SEO.",
    },
  },
  {
    id: "mentoring",
    icon: Users,
    title: { en: "Mentoring & Leadership", id: "Mentoring & Kepemimpinan" },
    desc: {
      en: "Guiding project teams, university labs, and bootcamp cohorts.",
      id: "Memimpin tim proyek, asisten praktikum, dan mentoring peserta bootcamp.",
    },
  },
];

export function AboutSection() {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale].about;

  const techCount = TECH_STACK_ROW_1.length + TECH_STACK_ROW_2.length;
  const stats = [
    {
      value: "3.93",
      label: { en: "GPA · 1st Best Graduate", id: "IPK · Lulusan Terbaik #1" },
    },
    {
      value: `${PROJECTS.length}+`,
      label: { en: "Projects Built", id: "Proyek Dibangun" },
    },
    {
      value: `${EXPERIENCES.length}`,
      label: { en: "IT Experiences", id: "Pengalaman IT" },
    },
    {
      value: `${techCount}+`,
      label: { en: "Tech Stack & Tools", id: "Tech Stack & Alat" },
    },
  ];

  return (
    <section
      id="about"
      className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 lg:px-10"
    >
      <div className="sky-wash-top overflow-hidden rounded-[2rem] border editorial-hairline px-6 py-12 sm:px-10 sm:py-16 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Focus Card (replaces unrelated project photo) */}
          <Reveal className="lg:col-span-5">
            <div className="editorial-card rounded-3xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3 border-b editorial-hairline pb-4">
                <div>
                  <p className="font-display text-base font-bold text-ink">
                    {PROFILE.name}
                  </p>
                  <p className="font-secondary text-xs text-ink-muted">
                    {locale === "id"
                      ? "S1 Teknik Informatika · Web Developer"
                      : "B.Sc. Informatics Engineering · Web Developer"}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <GraduationCap className="h-5 w-5" />
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {FOCUS_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.id} className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tinted text-accent">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold text-ink">
                          {pickText(pillar.title, locale)}
                        </p>
                        <p className="mt-0.5 font-secondary text-xs leading-relaxed text-ink-secondary">
                          {pickText(pillar.desc, locale)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Right About Copy */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="font-secondary text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {copy.eyebrow}
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-4xl">
              {pickText(PROFILE.aboutHeading, locale)}
            </h2>
            <p className="mt-4 font-secondary text-sm leading-relaxed text-ink-secondary sm:text-base sm:leading-[1.8]">
              {pickText(PROFILE.bio, locale)}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                id="about-resume-btn"
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(37,99,235,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover"
              >
                <Download className="h-4 w-4" />
                <span>{copy.downloadResume}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-1.5 rounded-full border editorial-hairline bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-subtle"
              >
                <span>{copy.viewExperience}</span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* 4-Column Dynamic Editorial Metrics Row */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t editorial-hairline pt-10 md:grid-cols-4">
          {stats.map((metric, idx) => (
            <motion.div
              key={metric.value + idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.07,
                ease: EASE_EDITORIAL,
              }}
            >
              <p className="font-display text-3xl font-bold tracking-tight tabular-nums text-ink sm:text-4xl">
                {metric.value}
              </p>
              <p className="mt-1 font-secondary text-xs font-medium text-ink-muted sm:text-sm">
                {pickText(metric.label, locale)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
