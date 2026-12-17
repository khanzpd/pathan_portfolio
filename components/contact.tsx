"use client";

import { FormEvent, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { profile } from "@/data/portfolio";
import { ArrowIcon, EASE, Magnetic, useReducedMotionSafe } from "./ui";

function Line({
  children,
  delay,
  play,
}: {
  children: ReactNode;
  delay: number;
  play: boolean;
}) {
  const reduced = useReducedMotionSafe();

  return (
    <span className="block overflow-hidden px-[0.06em] pb-[0.18em] pt-[0.08em]">
      <motion.span
        className="block"
        initial={reduced ? false : { y: "110%" }}
        animate={{ y: play || reduced ? "0%" : "110%" }}
        transition={{ duration: reduced ? 0 : 0.7, delay: play ? delay : 0, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotionSafe();
  const seen = useInView(sectionRef, { once: true, amount: 0.15 });
  const [opened, setOpened] = useState(false);
  const play = reduced || seen || opened;
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setOpened(true);
      },
      { threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") || ""),
          email: String(data.get("email") || ""),
          message: String(data.get("message") || ""),
          permission: data.get("permission") === "on",
        }),
      });
      const result = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) {
        setStatus("error");
        setError(result?.error || "The note could not be sent.");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
      setError("The note could not be sent. Try again in a moment.");
    }
  }

  const field =
    "mt-2 w-full rounded-2xl border border-line bg-bg px-4 py-3.5 text-base text-ink outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-muted/60 focus:border-gold focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--gold)_18%,transparent)]";

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="scroll-mt-24 border-t border-line px-5 py-16 md:px-10 md:py-20"
    >
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:gap-14">
        <div>
          <div className="mb-6 flex items-center gap-4">
            <span className="font-mono text-[11px] tracking-[0.32em] text-gold">05</span>
            <span className="h-px w-12 bg-gold/70" />
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">Contact</span>
          </div>
          <h2 className="max-w-xl font-display text-[clamp(2.6rem,4.6vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
            <Line play={play} delay={0}>
              Let&apos;s build
            </Line>
            <Line play={play} delay={0.08}>
              something worth
            </Line>
            <Line play={play} delay={0.16}>
              <span className="font-serif font-normal italic text-gold">explaining.</span>
            </Line>
          </h2>

          <motion.div
            className="mt-8 max-w-md"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={play || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: reduced ? 0 : 0.6, delay: play ? 0.28 : 0, ease: EASE }}
          >
            <a
              href={`mailto:${profile.email}`}
              className="text-lg font-medium tracking-[-0.03em] transition-colors hover:text-gold"
            >
              {profile.email}
            </a>
            <div className="mt-3 flex flex-col gap-1.5 font-mono text-[12px] uppercase tracking-[0.16em] text-muted">
              <a href={profile.phoneHref} className="w-fit transition-colors hover:text-gold">
                {profile.phoneDisplay}
              </a>
              <p>{profile.location}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={copyEmail} className="btn btn-ghost">
                {copied ? "Copied" : "Copy email"}
              </button>
              <a href={profile.resume} className="btn btn-solid">
                Download resume
              </a>
            </div>
          </motion.div>
        </div>

        <motion.form
          onSubmit={onSubmit}
          className="rounded-[1.75rem] border border-line bg-bg-2/80 p-6 shadow-[0_30px_60px_-42px_rgba(23,23,23,0.55)] md:p-8"
          initial={reduced ? false : { opacity: 0, y: 22 }}
          animate={play || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: reduced ? 0 : 0.7, delay: play ? 0.12 : 0, ease: EASE }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">Write directly</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
            This sends the note straight to my inbox. Reply goes back to the address you enter.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Name</span>
              <input name="name" required autoComplete="name" maxLength={120} className={field} />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Email</span>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                maxLength={160}
                className={field}
              />
            </label>
          </div>

          <label className="mt-4 block">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Message</span>
            <textarea
              name="message"
              required
              rows={5}
              maxLength={4000}
              placeholder="Type your message here"
              className={`${field} resize-none`}
            />
          </label>

          <label className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-muted">
            <input
              name="permission"
              type="checkbox"
              required
              className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--gold)]"
            />
            <span>I give permission to contact me at this email address.</span>
          </label>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="min-h-5 text-sm" aria-live="polite">
              {status === "sent" ? (
                <span className="text-gold">Got it. I&apos;ll write back at the address you gave.</span>
              ) : null}
              {status === "error" ? <span className="text-muted">{error}</span> : null}
            </p>
            <Magnetic>
              <button type="submit" className="btn btn-solid" disabled={status === "sending"}>
                {status === "sending" ? "Sending" : status === "sent" ? "Sent" : "Send"}
                <ArrowIcon />
              </button>
            </Magnetic>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
