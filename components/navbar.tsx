"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { nav, profile } from "@/data/portfolio";
import { useScrollLock } from "./scroll-lock";
import { EASE } from "./ui";

const links = [{ href: "#top", label: "Home", index: "00" }, ...nav];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState("--:--:--");
  const [active, setActive] = useState("#top");
  const [pill, setPill] = useState({ left: 4, width: 0 });
  const activeRef = useRef("#top");
  const scrolledRef = useRef(false);
  const navRef = useRef<HTMLElement>(null);
  const lenisRef = useRef<{
    scrollTo: (
      target: string | HTMLElement,
      options?: { offset?: number; duration?: number },
    ) => void;
  } | null>(null);

  useScrollLock("menu", open);

  const onScroll = useCallback(
    (instance: { scroll: number }) => {
      const y = instance.scroll;
      const nextScrolled = y > 16;
      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }

      const marker = y + 220;
      let nextActive = links[0].href;
      for (const item of links) {
        const section = document.querySelector(item.href);
        if (!(section instanceof HTMLElement)) continue;
        const top = section.getBoundingClientRect().top + y;
        if (top <= marker) nextActive = item.href;
      }
      if (nextActive !== activeRef.current) {
        activeRef.current = nextActive;
        setActive(nextActive);
      }
    },
    [],
  );

  useLenis((instance) => {
    lenisRef.current = instance;
    onScroll(instance);
  }, [onScroll]);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || !document.querySelector(hash)) return;
    const frame = window.requestAnimationFrame(() => {
      lenisRef.current?.scrollTo(hash, { offset: 0 });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
      }).format(new Date());

    const paint = () => setTime(format());
    const kick = window.setTimeout(paint, 0);
    const id = window.setInterval(paint, 1000);
    return () => {
      window.clearTimeout(kick);
      window.clearInterval(id);
    };
  }, []);

  useEffect(() => {
    const navEl = navRef.current;
    const link = navEl?.querySelector<HTMLElement>(`a[href="${active}"]`);
    if (!navEl || !link) return;
    setPill({ left: link.offsetLeft, width: link.offsetWidth });
  }, [active]);

  function toggleMenu() {
    setOpen((value) => !value);
  }

  function go(event: MouseEvent<HTMLAnchorElement>, href: string) {
    event.preventDefault();
    event.stopPropagation();
    setOpen(false);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(href, { offset: -88, duration: 1.05 });
    }
    window.history.replaceState(null, "", href);
  }

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-[90]"
      >
        <div
          className={`mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-5 py-3.5 pr-14 md:px-10 md:pr-20 ${
            scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-md" : ""
          }`}
        >
          <a href="#top" onClick={(event) => go(event, "#top")} className="flex min-w-0 items-center gap-3" aria-label="Back to top">
            <span className="relative grid h-11 w-11 shrink-0 place-items-center">
              <span className="absolute inset-0 rounded-full border border-ink/20" />
              <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-gold" />
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink font-serif text-lg italic leading-none text-bg">
                P
              </span>
            </span>
            <span className="hidden truncate text-[15px] font-medium tracking-[-0.03em] text-ink sm:block">
              {profile.name}
            </span>
          </a>

          <nav
            ref={navRef}
            className="relative hidden items-center rounded-full border border-line bg-bg/70 p-1 shadow-[0_10px_30px_rgba(0,0,0,0.05)] backdrop-blur-md lg:flex"
            aria-label="Primary"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-ink transition-[left,width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ left: pill.left, width: pill.width }}
            />
            {links.map((item) => {
              const current = active === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => go(event, item.href)}
                  aria-current={current ? "page" : undefined}
                  className={`relative z-10 rounded-full px-3.5 py-2 text-[13px] tracking-[-0.01em] transition-colors ${
                    current ? "text-bg" : "text-ink/65 hover:text-ink"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            <a
              href={profile.resume}
              className="hidden items-center rounded-full border border-line px-4 py-2.5 text-[13px] font-medium tracking-[-0.01em] text-ink transition-colors hover:border-gold hover:text-gold sm:inline-flex"
            >
              Resume
            </a>
            <a
              href="#contact"
              onClick={(event) => go(event, "#contact")}
              className="inline-flex items-center rounded-full bg-ink px-4 py-2.5 text-[13px] font-medium tracking-[-0.01em] text-bg transition-colors hover:bg-gold"
            >
              Hire me
            </a>
            <p className="hidden font-mono text-[11px] tabular-nums tracking-[0.16em] text-muted xl:block">{time} IST</p>
            <button
              type="button"
              className="rounded-full border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={toggleMenu}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[80] flex flex-col bg-bg px-5 pt-28 md:px-10"
            initial={{ y: "-8%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-6%", opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {links.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => go(event, item.href)}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.08 + index * 0.05, duration: 0.45, ease: EASE }}
                  className="flex items-baseline justify-between border-b border-line py-5"
                >
                  <span className="font-display text-4xl tracking-tight">{item.label}</span>
                  <span className="font-mono text-xs text-gold">{item.index}</span>
                </motion.a>
              ))}
            </nav>
            <a
              href="#contact"
              onClick={(event) => go(event, "#contact")}
              className="mt-8 inline-flex w-fit items-center rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-bg"
            >
              Hire me
            </a>
            <div className="mt-auto flex flex-col gap-3 pb-10 font-mono text-xs uppercase tracking-[0.18em] text-muted">
              <a href={`mailto:${profile.email}`} className="hover:text-gold">
                {profile.email}
              </a>
              <a href={profile.phoneHref} className="hover:text-gold">
                {profile.phoneDisplay}
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
