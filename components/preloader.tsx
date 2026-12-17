"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useScrollLock } from "./scroll-lock";
import { EASE } from "./ui";

export function Preloader({
  active,
  onReady,
  onFinish,
}: {
  active: boolean;
  onReady: () => void;
  onFinish: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useScrollLock("intro", true);

  useEffect(() => {
    if (!active) return;

    let frame = 0;
    const start = performance.now();
    const duration = 1700;

    const tick = (now: number) => {
      const next = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(next);
      if (next < 100) {
        frame = requestAnimationFrame(tick);
        return;
      }
      onReady();
      setLeaving(true);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, onReady]);

  return (
    <motion.div
      className="fixed inset-0 z-[120] flex flex-col bg-bg px-5 py-6 text-ink md:px-10"
      initial={{ y: 0 }}
      animate={leaving ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (leaving) onFinish();
      }}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.28em] text-gold">
        <span>PDK</span>
        <span>BENGALURU</span>
      </div>

      <div className="relative flex flex-1 flex-col items-center justify-center text-center">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[34vh] w-[min(90vw,680px)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,42,24,0.28),transparent_68%)] blur-2xl" />
        <p className="title-glow relative overflow-hidden font-display text-[clamp(4rem,14vw,8rem)] font-semibold uppercase leading-[0.84] tracking-[0.04em]">
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            animate={active ? { y: "0%" } : { y: "110%" }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            Pathan
          </motion.span>
        </p>
        <motion.p
          className="relative mt-5 font-mono text-[clamp(0.72rem,1.6vw,0.95rem)] uppercase tracking-[0.42em] text-white/80"
          initial={{ opacity: 0, y: 12 }}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
        >
          Full Stack Developer
        </motion.p>
      </div>

      <div className="grid grid-cols-[1fr_auto] items-center gap-6">
        <div className="h-px bg-line">
          <div className="h-full bg-gold transition-[width] duration-100" style={{ width: `${progress}%` }} />
        </div>
        <span className="font-mono text-sm tabular-nums tracking-[0.2em] text-ink">
          {String(progress).padStart(3, "0")}
        </span>
      </div>
    </motion.div>
  );
}
