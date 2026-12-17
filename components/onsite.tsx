"use client";

import { motion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { onsite } from "@/data/portfolio";
import { EASE, useReducedMotionSafe } from "./ui";

const PLACE = onsite.place.split(" ");

function SouthAfricaFlag() {
  const uid = useId().replace(/:/g, "");
  const frame = `${uid}-frame`;
  const hoist = `${uid}-hoist`;

  return (
    <svg viewBox="0 0 90 60" className="h-full w-full" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={frame}>
          <path d="M0 0h90v60H0z" />
        </clipPath>
        <clipPath id={hoist}>
          <path d="m0 0 45 30L0 60z" />
        </clipPath>
      </defs>
      <path fill="#E03C31" d="M0 0h90v30H45z" />
      <path fill="#001489" d="M0 60h90V30H45z" />
      <g clipPath={`url(#${frame})`} fill="none">
        <path stroke="#FFFFFF" strokeWidth="20" d="M90 30H45L0 0v60l45-30" />
        <path
          fill="#000000"
          stroke="#FFB81C"
          strokeWidth="20"
          clipPath={`url(#${hoist})`}
          d="m0 0 45 30L0 60"
        />
        <path stroke="#007749" strokeWidth="12" d="m0 0 45 30h45M0 60l45-30" />
      </g>
    </svg>
  );
}

export function Onsite() {
  const section = useRef<HTMLElement>(null);
  const reduced = useReducedMotionSafe();
  const [phase, setPhase] = useState("shown");
  const waiting = phase === "armed" && !reduced;

  useEffect(() => {
    if (reduced) return;
    const node = section.current;
    if (!node) return;

    const inView = () => {
      const box = node.getBoundingClientRect();
      return box.top < window.innerHeight * 0.9 && box.bottom > 64;
    };

    if (!inView()) setPhase("armed");

    const show = () => {
      if (inView()) setPhase("shown");
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setPhase("shown");
      },
      { threshold: 0.16 },
    );
    observer.observe(node);
    window.addEventListener("scroll", show, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", show);
    };
  }, [reduced]);

  return (
    <section ref={section} id="onsite" data-show={phase} className="scroll-mt-24 px-5 py-8 md:px-10 md:py-12">
      <div className="mx-auto max-w-[1400px]">
        <div className="onsite-card relative overflow-hidden rounded-[2rem] border border-line bg-bg px-5 py-10 sm:px-8 md:px-14 md:py-16">
          <motion.span
            aria-hidden
            className="absolute inset-x-0 top-0 h-px origin-left bg-gold"
            initial={false}
            animate={{ scaleX: waiting ? 0 : 1 }}
            transition={{ duration: waiting || reduced ? 0 : 1.05, ease: EASE }}
          />

          <div className="grid min-w-0 items-end gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
            <div className="min-w-0">
              <motion.div
                className="flex items-center gap-4"
                initial={false}
                animate={{ opacity: waiting ? 0 : 1, y: waiting ? 12 : 0 }}
                transition={{ duration: waiting || reduced ? 0 : 0.55, ease: EASE }}
              >
                <span
                  className="relative h-10 w-[3.55rem] shrink-0 overflow-hidden rounded-md border border-line shadow-[0_10px_24px_-16px_rgba(23,23,23,0.55)]"
                  title="South Africa"
                >
                  <SouthAfricaFlag />
                </span>
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-gold">Client engagement</p>
              </motion.div>

              <h2 className="mt-6 flex flex-wrap items-center gap-x-[0.16em] gap-y-3 font-display text-[clamp(2.5rem,11vw,6.2rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
                {PLACE.map((word, index) => (
                  <span key={word} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                    <motion.span
                      className={`inline-block ${index === 1 ? "font-serif font-normal italic text-gold" : ""}`}
                      initial={false}
                      animate={{ y: waiting ? "110%" : "0%" }}
                      transition={{
                        duration: waiting || reduced ? 0 : 0.78,
                        delay: waiting || reduced ? 0 : 0.08 + index * 0.1,
                        ease: EASE,
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
                <motion.span
                  className="ml-2 inline-flex h-[0.42em] w-[0.68em] overflow-hidden rounded-[0.08em] border border-line align-middle shadow-[0_12px_28px_-18px_rgba(23,23,23,0.6)]"
                  aria-hidden="true"
                  initial={false}
                  animate={{ opacity: waiting ? 0 : 1, scale: waiting ? 0.86 : 1 }}
                  transition={{
                    duration: waiting || reduced ? 0 : 0.55,
                    delay: waiting || reduced ? 0 : 0.28,
                    ease: EASE,
                  }}
                >
                  <SouthAfricaFlag />
                </motion.span>
              </h2>
            </div>

            <div className="min-w-0">
              <motion.p
                className="font-mono text-[12px] tracking-[0.16em] text-gold"
                initial={false}
                animate={{ opacity: waiting ? 0 : 1, y: waiting ? 14 : 0 }}
                transition={{ duration: waiting || reduced ? 0 : 0.6, delay: waiting || reduced ? 0 : 0.28, ease: EASE }}
              >
                {onsite.span}
              </motion.p>
              <motion.p
                className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
                initial={false}
                animate={{ opacity: waiting ? 0 : 1, y: waiting ? 16 : 0 }}
                transition={{ duration: waiting || reduced ? 0 : 0.7, delay: waiting || reduced ? 0 : 0.4, ease: EASE }}
              >
                {onsite.summary}
              </motion.p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {onsite.points.map((point, index) => (
                  <motion.li
                    key={point}
                    className="rounded-full border border-line bg-bg-2 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink sm:px-4 sm:text-[11px] sm:tracking-[0.16em]"
                    initial={false}
                    animate={{ opacity: waiting ? 0 : 1, y: waiting ? 12 : 0 }}
                    transition={{
                      duration: waiting || reduced ? 0 : 0.5,
                      delay: waiting || reduced ? 0 : 0.52 + index * 0.08,
                      ease: EASE,
                    }}
                  >
                    {point}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
