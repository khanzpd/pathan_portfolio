"use client";

import { useLenis } from "lenis/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const ScrollLockContext = createContext<(id: string, locked: boolean) => void>(() => {});

export function useScrollLock(id: string, locked: boolean) {
  const setLock = useContext(ScrollLockContext);

  useEffect(() => {
    setLock(id, locked);
    return () => setLock(id, false);
  }, [id, locked, setLock]);
}

export function ScrollLockProvider({ children }: { children: ReactNode }) {
  const lenis = useLenis();
  const [locks, setLocks] = useState<string[]>([]);
  const setLock = useCallback((id: string, locked: boolean) => {
    setLocks((current) => {
      const has = current.includes(id);
      if (locked && !has) return [...current, id];
      if (!locked && has) return current.filter((item) => item !== id);
      return current;
    });
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("scroll-locked", locks.length > 0);
    if (!lenis) return;
    if (locks.length > 0) lenis.stop();
    else lenis.start();
  }, [lenis, locks]);

  return <ScrollLockContext.Provider value={setLock}>{children}</ScrollLockContext.Provider>;
}
