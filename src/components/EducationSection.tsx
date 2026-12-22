"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, GraduationCap, MapPin, Trophy } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";
import { pickText, UI_COPY } from "@/data/translations";
import { useLanguage } from "@/components/LanguageProvider";
import { EASE_EDITORIAL, Reveal } from "@/components/MotionPrimitives";

export function EducationSection() {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale].experience;

  return (
    <section
      id="education"
      className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-8 sm:py-16 lg:px-10"
    >
      <Reveal className="mb-8">
        <p className="font-secondary text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          {copy.educationEyebrow}
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-ink sm:text-4xl">
          {copy.educationHeading}
        </h2>
      </Reveal>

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
                {edu.logo ? (
                  <span className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border editorial-hairline bg-white p-1.5 shadow-sm sm:h-16 sm:w-16">
                    <Image
                      src={edu.logo}
                      alt={edu.logoAlt ?? pickText(edu.institution, locale)}
                      width={64}
                      height={64}
                      loading="eager"
                      className="h-full w-full object-contain"
                    />
                  </span>
                ) : (
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.55)] sm:h-14 sm:w-14"
                    aria-hidden="true"
                  >
                    <GraduationCap className="h-6 w-6" />
                  </span>
                )}

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-0.5 font-secondary text-xs font-semibold text-accent-text">
                      <Trophy className="h-3.5 w-3.5" />
                      {pickText(edu.honorsBadge, locale)}
                    </span>
                    <span className="inline-flex items-center gap-1 font-secondary text-xs tabular-nums text-ink-muted">
                      <Calendar className="h-3.5 w-3.5 text-accent" />
                      {pickText(edu.period, locale)}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                    {pickText(edu.institution, locale)}
                  </h3>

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
    </section>
  );
}
