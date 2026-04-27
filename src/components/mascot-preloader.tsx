"use client";

import { useEffect, useState } from "react";

import { ALL_MASCOT_VARIANTS, Mascot } from "~/components/mascot";

export function MascotPreloader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number },
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => setReady(true), {
        timeout: 2000,
      });
      return () => win.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(() => setReady(true), 500);
    return () => window.clearTimeout(id);
  }, []);

  if (!ready) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 h-px w-px overflow-hidden opacity-0"
    >
      {ALL_MASCOT_VARIANTS.map((variant) => (
        <Mascot key={variant} variant={variant} size="h-px w-px" />
      ))}
    </div>
  );
}
