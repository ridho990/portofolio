"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { EASE_EDITORIAL, Reveal } from "@/components/MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 lg:px-10"
    >
      <div className="sky-wash-top overflow-hidden rounded-[2rem] border editorial-hairline px-6 py-12 sm:px-10 sm:py-16 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Visual Card */}
          <Reveal className="lg:col-span-5">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border editorial-hairline bg-surface shadow-[0_20px_42px_-18px_rgba(37,99,235,0.2)]">
              <Image
                src="/images/webft.png"
                alt="Featured UI/UX redesign work by Ridho Ahmad Fauzi"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border editorial-hairline bg-surface/92 px-4 py-2.5 backdrop-blur-md">
                <div>
                  <p className="text-xs font-semibold text-ink">
                    {PROFILE.name}
                  </p>
                  <p className="text-[11px] text-ink-muted">
                    Frontend &amp; UI/UX Redesign
                  </p>
                </div>
                <span className="rounded-full bg-accent-soft px-2.5 py-1 font-secondary text-[11px] font-semibold text-accent">
                  Lampung, ID
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right About Copy */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="font-secondary text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              About Me
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-4xl">
              {PROFILE.aboutHeading}
            </h2>
            <p className="mt-4 font-secondary text-sm leading-relaxed text-ink-secondary sm:text-base sm:leading-[1.8]">
              {PROFILE.bio}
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
                <span>Download Resume</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-1.5 rounded-full border editorial-hairline bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-subtle"
              >
                <span>Lihat Pengalaman</span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* 4-Column Editorial Metrics Row */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t editorial-hairline pt-10 md:grid-cols-4">
          {PROFILE.metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.07,
                ease: EASE_EDITORIAL,
              }}
            >
              <p className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {metric.value}
              </p>
              <p className="mt-1 text-xs font-medium text-ink-muted sm:text-sm">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
