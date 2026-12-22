"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar } from "lucide-react";
import { RECENT_POSTS } from "@/data/portfolio";
import { pickText, UI_COPY } from "@/data/translations";
import { useLanguage } from "@/components/LanguageProvider";
import { EASE_EDITORIAL, Reveal } from "@/components/MotionPrimitives";

export function RecentPostsSection() {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale].recentPosts;

  return (
    <section
      id="recent-post"
      className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-8 sm:py-16 lg:px-10"
    >
      <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
        <div>
          <p className="font-secondary text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            {copy.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-ink sm:text-4xl">
            {copy.heading}
          </h2>
        </div>

        <p className="max-w-sm font-secondary text-sm text-ink-secondary">
          {copy.subtitle}
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {RECENT_POSTS.map((post, idx) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.55,
              delay: idx * 0.1,
              ease: EASE_EDITORIAL,
            }}
            className="h-full"
          >
            <a
              id={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-card group flex h-full flex-col overflow-hidden rounded-3xl p-5 sm:p-6 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border editorial-hairline bg-subtle">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 520px"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-secondary text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-accent" />
                  {pickText(post.date, locale)}
                </span>
                <span aria-hidden="true" className="opacity-40">
                  |
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-accent-soft px-2.5 py-0.5 font-medium text-accent"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-3 flex items-start justify-between gap-3">
                <h3 className="font-display text-xl font-bold tracking-tight text-ink transition-colors duration-200 group-hover:text-accent sm:text-2xl">
                  {post.title}
                </h3>
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border editorial-hairline text-ink-muted transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <p className="mt-2.5 font-secondary text-sm leading-relaxed text-ink-secondary">
                {pickText(post.description, locale)}
              </p>
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
