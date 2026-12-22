"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
} from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio";
import { UI_COPY } from "@/data/translations";
import { useLanguage } from "@/components/LanguageProvider";
import { EASE_EDITORIAL, Reveal } from "@/components/MotionPrimitives";
import { SocialIcon } from "@/components/SocialIcons";

export function ContactSection() {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale].contact;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [hasError, setHasError] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setHasError(true);
      return;
    }

    setHasError(false);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setHasError(false);
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-6xl px-4 pt-8 pb-16 sm:px-8 sm:pb-20 lg:px-10"
    >
      <div className="sky-wash-top overflow-hidden rounded-[2rem] border editorial-hairline px-5 py-12 sm:px-10 sm:py-16 lg:px-12">
        {/* Consistent Header Row */}
        <Reveal className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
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
        </Reveal>

        {/* Stacked Layout: Balanced Full-Width Form Card */}
        <div className="flex flex-col gap-8">
          <Reveal delay={0.06}>
            <div className="editorial-card rounded-3xl p-6 sm:p-8">
              <div className="flex flex-col gap-4 border-b editorial-hairline pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                    {copy.formTitle}
                  </p>
                  <p className="mt-1 font-secondary text-sm text-ink-muted">
                    {copy.formSubtitle}
                  </p>
                </div>

                {/* Compact Direct Email Pill inside Form Header */}
                <button
                  id="copy-email-btn"
                  type="button"
                  onClick={handleCopyEmail}
                  className="group inline-flex w-fit max-w-full items-center gap-2.5 rounded-full border editorial-hairline bg-tinted px-3.5 py-2 text-left transition-colors hover:border-accent/40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span className="truncate font-secondary text-xs font-medium text-ink sm:text-sm">
                    {PROFILE.email}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-[11px] font-semibold text-ink-secondary transition-colors group-hover:text-accent">
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16 }}
                          className="inline-flex items-center gap-1 text-accent"
                        >
                          <Check className="h-3 w-3" />
                          {copy.copied}
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16 }}
                          className="inline-flex items-center gap-1"
                        >
                          <Copy className="h-3 w-3" />
                          {copy.copy}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                </button>
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                    className="mt-6 rounded-2xl border editorial-hairline bg-tinted p-6 text-center"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-ink">
                      {copy.draftReadyTitle}
                    </h3>
                    <p className="mt-1.5 font-secondary text-sm text-ink-secondary">
                      {copy.draftReadyBody}{" "}
                      <span className="font-secondary font-semibold text-ink">
                        {PROFILE.email}
                      </span>
                      .
                    </p>
                    <button
                      id="send-another-btn"
                      type="button"
                      onClick={handleReset}
                      className="mt-5 inline-flex items-center justify-center rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors cursor-pointer"
                    >
                      {copy.writeAnother}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-6 space-y-4"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="nama"
                          className="mb-1.5 block font-secondary text-xs font-semibold uppercase tracking-wider text-ink-muted"
                        >
                          {copy.nameLabel}
                        </label>
                        <input
                          type="text"
                          name="nama"
                          id="nama"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={copy.namePlaceholder}
                          required
                          className="editorial-input w-full rounded-2xl px-4 py-3 font-secondary text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-1.5 block font-secondary text-xs font-semibold uppercase tracking-wider text-ink-muted"
                        >
                          {copy.emailLabel}
                        </label>
                        <input
                          type="email"
                          name="email"
                          id="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={copy.emailPlaceholder}
                          required
                          className="editorial-input w-full rounded-2xl px-4 py-3 font-secondary text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="pesan"
                        className="mb-1.5 block font-secondary text-xs font-semibold uppercase tracking-wider text-ink-muted"
                      >
                        {copy.messageLabel}
                      </label>
                      <textarea
                        name="pesan"
                        id="pesan"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={copy.messagePlaceholder}
                        required
                        className="editorial-input w-full resize-none rounded-2xl px-4 py-3 font-secondary text-sm leading-relaxed"
                      />
                    </div>

                    {hasError && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        role="alert"
                        className="font-secondary text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        {copy.validationError}
                      </motion.p>
                    )}

                    <div className="flex justify-end pt-1">
                      <button
                        type="submit"
                        name="submit"
                        id="submit"
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover sm:w-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                      >
                        <span>{copy.sendButton}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Stacked Social Profiles Row — Balanced 4 Columns on Desktop */}
          <Reveal delay={0.1}>
            <p className="mb-3 font-secondary text-xs font-semibold uppercase tracking-wider text-ink-muted">
              {copy.socialProfiles}
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  id={`social-link-${social.id}`}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-card group flex items-center justify-between rounded-2xl px-4 py-3.5 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="shrink-0 text-ink transition-colors duration-200 group-hover:text-accent">
                      <SocialIcon id={social.id} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold leading-tight text-ink">
                        {social.label}
                      </p>
                      <p className="mt-0.5 truncate font-secondary text-xs text-ink-muted">
                        {social.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
