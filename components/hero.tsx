"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { EASE, useReducedMotionSafe } from "./ui";

const CUTOUT = "/images/pathanza.webp";
const NAME = "PATHAN".split("");
const ROLES = ["Full Stack Developer", "Technical Lead", "Product Lead"] as const;

export function Hero() {
  const reduced = useReducedMotionSafe();
  const stage = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: stage,
    offset: ["start start", "end start"],
  });
  const nameX = useTransform(scrollYProgress, [0, 1], [0, -72]);

  return (
    <section id="top" ref={stage} className="relative min-h-[100svh] overflow-hidden bg-bg text-ink">
      <div className="hero-dots pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1500px] flex-col px-5 pt-28 pb-10 md:px-10 md:pt-32">
        <div className="relative z-20 md:max-w-[52%]">
          <motion.p
            className="inline-flex w-fit items-center gap-3 rounded-full border border-line bg-bg/70 px-4 py-1.5 font-mono text-[12px] text-muted backdrop-blur-sm"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="text-ink">{profile.currentTitle}</span>
            <span className="hidden h-3 w-px bg-line sm:block" />
            <span className="hidden sm:inline">{profile.location}</span>
          </motion.p>

          <motion.p
            className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
          >
            <span className="font-serif text-[clamp(1.9rem,3.4vw,3.2rem)] leading-none italic">Hello, I&apos;m</span>
            <span className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
              <span className="text-ink/35">— </span>
              <RoleLine reduced={reduced} />
            </span>
          </motion.p>
        </div>

        <motion.h1
          style={{ x: reduced ? 0 : nameX }}
          className="relative z-0 mt-2 -mx-1 font-display text-[18vw] leading-[0.8] font-semibold tracking-[-0.065em] whitespace-nowrap select-none md:-mx-2 md:text-[clamp(4.4rem,16.8vw,16rem)]"
          aria-label={profile.name}
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          {NAME.map((letter, index) => {
            const mix = Math.round(100 - (index / (NAME.length - 1)) * 82);
            return (
              <span key={`${letter}-${index}`} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
                <motion.span
                  className="inline-block"
                  style={{ color: `color-mix(in oklab, var(--ink) ${mix}%, var(--name-fade))` }}
                  initial={reduced ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, delay: 0.12 + index * 0.06, ease: EASE }}
                >
                  {letter}
                </motion.span>
              </span>
            );
          })}
        </motion.h1>

        <div className="relative z-20 mt-2 h-[34vh] md:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={CUTOUT} alt="" className="mx-auto h-full w-auto object-contain object-bottom" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-bg to-transparent" />
        </div>

        <motion.div
          className="relative z-20 mt-8 max-w-[40ch] md:mt-10 md:max-w-[46%] lg:max-w-[40%]"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
        >
          <Tagline reduced={reduced} />
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-bg"
            >
              View selected projects
              <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-45" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m7 7 10 10" />
                <path d="M17 7v10H7" />
              </svg>
            </a>
            <a
              href={profile.resume}
              className="group inline-flex items-center gap-3 rounded-full border border-line bg-bg/70 px-6 py-3.5 text-sm font-medium backdrop-blur-sm transition-colors hover:border-ink"
            >
              Download resume
              <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 4v12" />
                <path d="m7 11 5 5 5-5" />
                <path d="M5 19h14" />
              </svg>
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full border border-line bg-bg/70 px-6 py-3.5 text-sm font-medium backdrop-blur-sm transition-colors hover:border-ink"
            >
              Get in touch
              <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="pointer-events-none absolute right-[1%] bottom-0 z-10 hidden h-[94vh] w-[min(50vw,680px)] items-end justify-end md:flex"
        initial={reduced ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.35, ease: EASE }}
      >
        {/* Studio portrait sits in front of the faded letters. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={CUTOUT} alt="" className="h-full w-auto max-w-none object-contain object-bottom" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-bg to-transparent" />
      </motion.div>

      <a
        href="#about"
        className="absolute right-[32%] bottom-[16%] z-30 hidden h-28 w-28 text-ink lg:block"
        aria-label="Continue to about"
      >
        <svg viewBox="0 0 100 100" className="h-full w-full animate-[spin_18s_linear_infinite]">
          <defs>
            <path id="hero-ring" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
          </defs>
          <text fill="currentColor" fontSize="8.5" letterSpacing="3.2">
            <textPath href="#hero-ring">FULL STACK DEVELOPER · BENGALURU · </textPath>
          </text>
        </svg>
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-line bg-bg/80 text-lg">↓</span>
        </span>
      </a>
    </section>
  );
}

const TAGLINE =
  "I lead engineering and product delivery, transforming complex business requirements into scalable, production-ready software.";
const TAGLINE_HOT = new Set(["engineering", "product", "delivery", "scalable", "production-ready", "software"]);

function Tagline({ reduced }: { reduced: boolean }) {
  const words = TAGLINE.replace(/\.$/, "").split(" ");

  return (
    <p className="text-[clamp(1.05rem,1.5vw,1.35rem)] leading-[1.45] tracking-[-0.02em] text-muted">
      {words.map((word, index) => {
        const clean = word.replace(/[.,]/g, "");
        const last = index === words.length - 1;
        return (
          <span key={`${word}-${index}`} className="mr-[0.28em] inline-block overflow-hidden align-bottom pb-[0.12em]">
            <motion.span
              className={`inline-block ${TAGLINE_HOT.has(clean) ? "text-ink" : ""}`}
              initial={reduced ? false : { y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.72, delay: 0.42 + index * 0.045, ease: EASE }}
            >
              {word}
              {last ? "." : ""}
            </motion.span>
          </span>
        );
      })}
    </p>
  );
}

function RoleLine({ reduced }: { reduced: boolean }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setIndex((value) => (value + 1) % ROLES.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom text-ink" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.span
          key={ROLES[index]}
          className="inline-block whitespace-nowrap"
          initial={reduced ? false : { y: "110%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={reduced ? undefined : { y: "-110%", opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
