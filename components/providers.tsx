"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useRef, type ReactNode } from "react";
import { ReadyContext } from "./ready";
import { ScrollLockProvider } from "./scroll-lock";
import { Locket, ThemeBoot } from "./theme";

const lenisOptions = {
  autoRaf: true,
  lerp: 0.085,
  wheelMultiplier: 0.9,
  anchors: true,
  stopInertiaOnNavigate: true,
};

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ReadyContext.Provider value={true}>
      <ReactLenis root options={lenisOptions}>
        <ScrollLockProvider>
          <ScrollProgress />
          <ThemeBoot />
          <Locket />
          <div className="grain" aria-hidden="true" />
          <div>{children}</div>
        </ScrollLockProvider>
      </ReactLenis>
    </ReadyContext.Provider>
  );
}

function ScrollProgress() {
  const bar = useRef<HTMLSpanElement>(null);

  useLenis((lenis) => {
    if (!bar.current) return;
    bar.current.style.transform = `scaleX(${lenis.progress})`;
  });

  return (
    <span
      ref={bar}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-40 h-px origin-left bg-gold"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
