"use client";

import { useEffect, useState } from "react";
import { nav } from "@/data/portfolio";

export function Rail() {
  const [active, setActive] = useState<string>(nav[0].href);

  useEffect(() => {
    const nodes = nav
      .map((item) => document.querySelector(item.href))
      .filter((node): node is Element => node instanceof Element);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0.15, 0.4, 0.7] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Section index"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
    >
      <ol className="flex flex-col items-end gap-3">
        {nav.map((item) => {
          const current = active === item.href;
          return (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={current ? "true" : undefined}
                className="group flex items-center gap-3"
              >
                <span className="font-mono text-[10px] tracking-[0.18em] text-gold opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {item.label}
                </span>
                <span
                  className={`h-1.5 w-1.5 rounded-full mix-blend-difference ${current ? "bg-white" : "bg-white/45"}`}
                />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
