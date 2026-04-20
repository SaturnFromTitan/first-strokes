"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

const SHOW_DELAY_MS = 180;
const MIN_VISIBLE_MS = 300;
const NAV_TIMEOUT_MS = 10_000;
const REDIRECT_TIMEOUT_MS = 8_000;

interface PendingContextValue {
  isVisible: boolean;
  begin: () => () => void;
  run: <T>(promise: Promise<T>) => Promise<T>;
  navigate: (href: string) => void;
  runRedirect: (fn: () => void) => void;
}

const PendingContext = createContext<PendingContextValue | undefined>(
  undefined,
);

export function PendingProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const countRef = useRef(0);
  const navTokensRef = useRef(new Set<() => void>());
  const isVisibleRef = useRef(false);
  const showTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const minVisibleUntilRef = useRef(0);

  const [isVisible, setIsVisible] = useState(false);

  const setVisible = useCallback((value: boolean) => {
    isVisibleRef.current = value;
    setIsVisible(value);
  }, []);

  const updateVisibility = useCallback(() => {
    const count = countRef.current;
    if (count > 0) {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
      if (isVisibleRef.current) return;
      if (showTimerRef.current) return;
      showTimerRef.current = setTimeout(() => {
        showTimerRef.current = null;
        minVisibleUntilRef.current = Date.now() + MIN_VISIBLE_MS;
        setVisible(true);
      }, SHOW_DELAY_MS);
      return;
    }
    if (showTimerRef.current) {
      clearTimeout(showTimerRef.current);
      showTimerRef.current = null;
    }
    if (!isVisibleRef.current) return;
    if (hideTimerRef.current) return;
    const remaining = minVisibleUntilRef.current - Date.now();
    if (remaining <= 0) {
      setVisible(false);
    } else {
      hideTimerRef.current = setTimeout(() => {
        hideTimerRef.current = null;
        if (countRef.current === 0) setVisible(false);
      }, remaining);
    }
  }, [setVisible]);

  const begin = useCallback(() => {
    countRef.current += 1;
    updateVisibility();
    let ended = false;
    return () => {
      if (ended) return;
      ended = true;
      countRef.current = Math.max(0, countRef.current - 1);
      updateVisibility();
    };
  }, [updateVisibility]);

  const run = useCallback(
    <T,>(promise: Promise<T>): Promise<T> => {
      const end = begin();
      return promise.finally(end);
    },
    [begin],
  );

  const navigate = useCallback(
    (href: string) => {
      const end = begin();
      let cleared = false;
      const cleanup = () => {
        if (cleared) return;
        cleared = true;
        clearTimeout(timeout);
        navTokensRef.current.delete(cleanup);
        end();
      };
      const timeout = setTimeout(cleanup, NAV_TIMEOUT_MS);
      navTokensRef.current.add(cleanup);
      router.push(href);
    },
    [begin, router],
  );

  const runRedirect = useCallback(
    (fn: () => void) => {
      const end = begin();
      setTimeout(end, REDIRECT_TIMEOUT_MS);
      fn();
    },
    [begin],
  );

  useEffect(() => {
    const tokens = Array.from(navTokensRef.current);
    navTokensRef.current.clear();
    for (const end of tokens) end();
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (showTimerRef.current) clearTimeout(showTimerRef.current);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  const value = useMemo<PendingContextValue>(
    () => ({ isVisible, begin, run, navigate, runRedirect }),
    [isVisible, begin, run, navigate, runRedirect],
  );

  return (
    <PendingContext.Provider value={value}>{children}</PendingContext.Provider>
  );
}

export function usePending() {
  const ctx = useContext(PendingContext);
  if (!ctx) throw new Error("usePending must be used within PendingProvider");
  return ctx;
}
