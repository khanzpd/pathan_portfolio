"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { about, profile } from "@/data/portfolio";
import { Photo } from "./photo";
import { EASE, useReducedMotionSafe } from "./ui";

function Rise({
  children,
  className,
  delay = 0,
  play,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  play: boolean;
}) {
  const reduced = useReducedMotionSafe();
  const show = reduced || play;

  return (
    <span className={`block overflow-hidden px-[0.04em] pb-[0.16em] pt-[0.06em] ${className ?? ""}`}>
      <motion.span
        className="block"
        initial={reduced ? false : { y: "115%" }}
        animate={{ y: show ? "0%" : "115%" }}
        transition={{ duration: reduced ? 0 : 0.85, delay: show ? delay : 0, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function About() {
  const section = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
  const seen = useInView(section, { once: true, amount: "some" });
  const [opened, setOpened] = useState(false);
  const play = seen || opened;

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setOpened(true);
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const { scrollYProgress: copyProgress } = useScroll({
    target: copy,
    offset: ["start 80%", "end 60%"],
  });
  const rule = useTransform(copyProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={section}
      id="about"
      data-play={play ? "yes" : "no"}
      className="scroll-mt-24 border-t border-line px-5 pb-8 pt-20 md:px-10 md:pb-10 md:pt-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-7">
            <div className="mb-8 flex items-center gap-4">
              <span className="font-mono text-[11px] tracking-[0.32em] text-gold">01</span>
              <span className="h-px w-12 bg-gold/70" />
              <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">About</span>
            </div>

            <h2 className="font-display text-[clamp(2.8rem,5.6vw,5.2rem)] font-semibold leading-[0.92] tracking-[-0.05em]">
              <Rise play={play}>Enterprise platforms,</Rise>
              <Rise className="mt-1" delay={0.12} play={play}>
                <span className="font-serif font-normal italic text-gold">led end to end.</span>
              </Rise>
            </h2>

            <div ref={copy} className="relative mt-10 max-w-xl pl-6">
              <motion.span
                aria-hidden
                className="absolute bottom-0 left-0 top-0 w-px origin-top bg-gold"
                style={{ scaleY: reduced ? 1 : rule }}
              />
              <div className="space-y-5 text-base leading-relaxed text-muted md:text-[1.05rem]">
                {about.paragraphs.map((paragraph, index) => (
                  <Rise key={paragraph.slice(0, 24)} delay={0.18 + index * 0.12} play={play}>
                    <span className="block py-px">{paragraph}</span>
                  </Rise>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pt-16">
            <div className="relative">
              <motion.div
                className="relative aspect-[4/5] overflow-hidden bg-bg-2"
                initial={reduced ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
                animate={{ clipPath: play || reduced ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
                transition={{ duration: reduced ? 0 : 1.15, ease: EASE }}
              >
                <Photo
                  src={profile.portrait.src}
                  fallback={profile.portrait.fallback}
                  alt={profile.portrait.alt}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </motion.div>

              <motion.div
                className="absolute -bottom-7 left-4 border border-line bg-bg px-5 py-4 shadow-[0_18px_40px_-28px_rgba(23,23,23,0.55)] md:-left-8"
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={play || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{ duration: reduced ? 0 : 0.7, delay: play ? 0.35 : 0, ease: EASE }}
              >
                <p className="font-display text-4xl font-semibold tracking-[-0.05em]">4+</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Years · {profile.location.split(",")[0]}
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="relative mt-14 lg:mt-16">
          <motion.span
            aria-hidden
            className="absolute inset-x-0 top-0 z-[1] h-px origin-left bg-gold"
            initial={reduced ? false : { scaleX: 0 }}
            animate={{ scaleX: play || reduced ? 1 : 0 }}
            transition={{ duration: reduced ? 0 : 0.9, ease: EASE }}
          />
          <dl className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {about.facts.map((fact, index) => (
              <motion.div
                key={fact.label}
                className="bg-bg px-5 py-6 lg:py-8"
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={play || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: reduced ? 0 : 0.6, delay: play ? 0.08 * index : 0, ease: EASE }}
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">{fact.label}</dt>
                <dd className="mt-3 text-lg leading-snug">{fact.value}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
