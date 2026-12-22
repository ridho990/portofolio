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

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const watermarkX = useTransform(scrollYProgress, [0, 1], [0, -32]);

  return (
    <section
      ref={sectionRef}
      id="welcome-section"
      className="mx-auto w-full max-w-6xl px-4 pt-5 pb-10 sm:px-8 lg:px-10"
    >
      {/* Signature Full-Bleed Rounded Editorial Hero Card */}
      <div className="sky-wash-bottom relative overflow-hidden rounded-[2rem] border editorial-hairline px-6 pt-10 pb-8 shadow-[0_24px_60px_-28px_rgba(37,99,235,0.22)] sm:px-10 sm:pt-12 sm:pb-10 lg:px-12 lg:pt-14 lg:pb-12">
        {/* Oversized Atmospheric Watermark Typography */}
        <motion.div
          style={{ x: watermarkX }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[44%] -translate-y-1/2 select-none overflow-hidden whitespace-nowrap text-center font-display text-[5.5rem] font-extrabold uppercase tracking-[0.04em] text-ink/[0.045] dark:text-white/[0.045] sm:text-[8.5rem] lg:text-[10.5rem]"
        >
          RIDHO &nbsp; DEVELOPER
        </motion.div>

        <div className="relative z-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Column */}
          <div className="flex flex-col justify-between lg:col-span-4 lg:min-h-[430px]">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
                className="font-display text-5xl leading-[1.02] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4rem]"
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
                className="mt-6 flex flex-wrap items-center gap-2.5"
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
              className="mt-8 max-w-xs font-secondary text-sm leading-relaxed text-ink-secondary lg:mt-16"
            >
              {pickText(PROFILE.heroIntro, locale)}
            </motion.p>
          </div>

          {/* Center Column: Studio Portrait */}
          <div className="flex justify-center lg:col-span-4">
            <motion.div
              style={{ y: portraitY }}
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE_EDITORIAL }}
              className="group relative aspect-[4/4.6] w-64 overflow-hidden rounded-[2rem] border-4 border-white/80 bg-subtle shadow-[0_28px_54px_-18px_rgba(37,99,235,0.32)] dark:border-slate-800/80 sm:w-76 lg:w-full lg:max-w-[315px]"
            >
              <Image
                src={PROFILE.avatar}
                alt={`Portrait of ${PROFILE.name}`}
                fill
                priority
                sizes="(max-width: 640px) 256px, (max-width: 1024px) 304px, 320px"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#c9e2ff]/55 via-transparent to-transparent dark:from-[#080f1d]/70"
              />
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col justify-between lg:col-span-4 lg:min-h-[430px] lg:items-end lg:text-right">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE_EDITORIAL }}
              className="flex flex-col lg:items-end"
            >
              <p className="font-display text-sm font-semibold text-ink">
                {copy.followMe}
              </p>

              <div className="mt-3 flex items-center gap-2">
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

              <p className="mt-3.5 max-w-[240px] font-secondary text-xs leading-relaxed text-ink-secondary sm:text-sm">
                {pickText(PROFILE.heroTagline, locale)}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: EASE_EDITORIAL }}
              className="mt-8 lg:mt-16"
            >
              <p className="font-display text-4xl font-extrabold uppercase leading-[1.02] tracking-[-0.025em] text-ink sm:text-5xl lg:text-[2.65rem]">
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
