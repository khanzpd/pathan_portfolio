"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from "react";

export type Theme = "light" | "dark";

const EVENT = "pdk-theme";
const KEY = "pdk-theme";

function subscribe(onStoreChange: () => void) {
  window.addEventListener(EVENT, onStoreChange);
  return () => window.removeEventListener(EVENT, onStoreChange);
}

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function serverTheme(): Theme {
  return "light";
}

export function useTheme() {
  return useSyncExternalStore(subscribe, readTheme, serverTheme);
}

export function ThemeBoot() {
  useEffect(() => {
    try {
      if (window.localStorage.getItem(KEY) === "dark") {
        document.documentElement.dataset.theme = "dark";
        window.dispatchEvent(new Event(EVENT));
      }
    } catch {
      /* keep the light theme */
    }
  }, []);

  return null;
}

export function toggleTheme() {
  const next: Theme = readTheme() === "dark" ? "light" : "dark";
  if (next === "dark") document.documentElement.dataset.theme = "dark";
  else delete document.documentElement.dataset.theme;
  try {
    window.localStorage.setItem(KEY, next);
  } catch {
    /* storage can be blocked; the attribute still switches this visit */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function Locket() {
  const theme = useTheme();
  const dark = theme === "dark";
  const [pull, setPull] = useState(0);
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ active: false, start: 0, moved: 0 });
  const rest = 104;

  function onPointerDown(event: PointerEvent<HTMLButtonElement>) {
    drag.current = { active: true, start: event.clientY - pull, moved: 0 };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (!drag.current.active) return;
    const next = Math.max(0, Math.min(150, event.clientY - drag.current.start));
    drag.current.moved = next;
    setPull(next);
  }

  function onPointerUp() {
    if (!drag.current.active) return;
    const shouldToggle = drag.current.moved > 56 || drag.current.moved < 8;
    drag.current.active = false;
    setDragging(false);
    setPull(0);
    if (shouldToggle) toggleTheme();
  }

  return (
    <div className="pointer-events-none fixed top-0 right-2 z-[110] h-48 w-[72px] md:right-5">
      <div className="flex flex-col items-center pt-1">
        {Array.from({ length: 6 }, (_, index) => (
          <span key={index} className="mb-1 h-1 w-1 rounded-full bg-ink/75" />
        ))}
        <span
          className="w-px bg-ink/45"
          style={{
            height: 36 + pull,
            transition: dragging ? "none" : "height 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
        <span className="locket" />
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={dark}
        aria-label={
          dark
            ? "Light switch. Pull the cord to switch to light mode."
            : "Light switch. Pull the cord to switch to dark mode."
        }
        title={dark ? "Pull for light mode" : "Pull for dark mode"}
        className="pointer-events-auto absolute top-0 left-0 h-[84px] w-[72px] cursor-grab rounded-full bg-transparent active:cursor-grabbing"
        style={{
          touchAction: "none",
          transform: `translate(0px, ${rest + pull}px)`,
          transition: dragging ? "none" : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      />
    </div>
  );
}
