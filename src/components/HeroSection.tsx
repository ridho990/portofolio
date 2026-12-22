"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio";
import { pickText, UI_COPY } from "@/data/translations";
import { useLanguage } from "@/components/LanguageProvider";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";
import { SocialIcon } from "@/components/SocialIcons";

export function HeroSection() {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale].hero;

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 24]);
  const watermarkX = useTransform(scrollYProgress, [0, 1], [0, -32]);

  return (
    <section
      ref={sectionRef}
      id="welcome-section"
      className="mx-auto w-full max-w-6xl px-4 pt-5 pb-10 sm:px-8 lg:px-10"
    >
      {/* Signature Full-Bleed Rounded Editorial Hero Card */}
      <div className="sky-wash-bottom relative overflow-hidden rounded-[2rem] border editorial-hairline px-6 pt-10 pb-0 shadow-[0_24px_60px_-28px_rgba(37,99,235,0.22)] sm:px-10 sm:pt-12 lg:px-12 lg:pt-14">
        {/* Oversized Atmospheric Watermark Typography behind cutout portrait */}
        <motion.div
          style={{ x: watermarkX }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[18%] select-none overflow-hidden whitespace-nowrap text-center font-display text-[4.25rem] font-extrabold uppercase tracking-[0.04em] text-ink/[0.045] dark:text-white/[0.05] sm:bottom-[17%] sm:text-[7rem] md:bottom-[19%] md:text-[8.5rem] lg:top-[44%] lg:bottom-auto lg:-translate-y-1/2 lg:text-[10.5rem]"
        >
          RIDHO &nbsp; DEVELOPER
        </motion.div>

        <div className="relative z-10 grid grid-cols-1 items-end gap-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-4 lg:grid-cols-12 lg:gap-4">
          {/* Left Column */}
          <div className="flex flex-col items-center justify-between text-center sm:h-full sm:items-start sm:text-left lg:col-span-4 lg:min-h-[450px] lg:pb-12">
            <div className="flex flex-col items-center sm:items-start">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
                className="font-display text-5xl leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl md:text-6xl lg:text-[4rem]"
              >
                <span className="block font-normal italic">
                  {copy.greeting}
                </span>
                <span className="block font-bold italic uppercase mt-0.5">
                  {PROFILE.firstName}
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: EASE_EDITORIAL }}
                className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:justify-start"
              >
                <a
                  id="hero-discuss-btn"
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                >
                  <span>{copy.discussCta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <a
                  id="download-resume-btn"
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border editorial-hairline bg-surface/90 px-4 py-3 text-xs font-semibold text-ink backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface"
                >
                  <Download className="h-3.5 w-3.5 text-accent" />
                  <span>{copy.resumeCta}</span>
                </a>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_EDITORIAL }}
              className="mt-6 max-w-sm font-secondary text-sm leading-relaxed text-ink-secondary sm:mt-8 sm:max-w-xs lg:mt-16"
            >
              {pickText(PROFILE.heroIntro, locale)}
            </motion.p>
          </div>

          {/* Center Column: Frameless Cutout Portrait seated flush at bottom */}
          <div className="order-last flex items-end justify-center self-end sm:col-span-2 sm:pt-2 lg:order-none lg:col-span-4 lg:pt-0">
            <motion.div
              style={{ y: portraitY }}
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.72, delay: 0.08, ease: EASE_EDITORIAL }}
              className="group relative -mb-1 aspect-[307/471] w-[250px] select-none sm:w-[290px] md:w-[320px] lg:w-[325px]"
            >
              <Image
                src={PROFILE.avatar}
                alt={`Portrait of ${PROFILE.name}`}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 640px) 250px, (max-width: 768px) 290px, (max-width: 1024px) 320px, 325px"
                className="object-contain object-bottom drop-shadow-[0_14px_26px_rgba(15,23,42,0.16)] transition-transform duration-700 ease-out origin-bottom group-hover:scale-[1.03]"
              />
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col items-center justify-between text-center sm:h-full sm:items-end sm:text-right lg:col-span-4 lg:min-h-[450px] lg:pb-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE_EDITORIAL }}
              className="flex flex-col items-center sm:items-end"
            >
              <p className="font-display text-sm font-semibold text-ink">
                {copy.followMe}
              </p>

              <div className="mt-3 flex items-center justify-center gap-2 sm:justify-end">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    id={`hero-social-${social.id}`}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={`${social.label} (${social.handle})`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border editorial-hairline bg-surface/90 text-ink shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white"
                  >
                    <SocialIcon id={social.id} className="h-4 w-4" />
                  </a>
                ))}
              </div>

              <p className="mt-3.5 max-w-[260px] font-secondary text-xs leading-relaxed text-ink-secondary sm:max-w-[240px] sm:text-sm">
                {pickText(PROFILE.heroTagline, locale)}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: EASE_EDITORIAL }}
              className="mt-6 sm:mt-8 lg:mt-16"
            >
              <p className="font-display text-4xl font-extrabold uppercase leading-[1.02] tracking-[-0.025em] text-ink sm:text-[2.35rem] md:text-5xl lg:text-[2.65rem]">
                <span className="block text-ink">WEB</span>
                <span className="block text-accent">DEVELOPER</span>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
