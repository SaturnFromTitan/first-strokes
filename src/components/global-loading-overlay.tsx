"use client";

import { Mascot } from "~/components/mascot";
import { usePending } from "~/lib/pending-context";

export function GlobalLoadingOverlay() {
  const { isVisible } = usePending();
  if (!isVisible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className="bg-cream/60 fixed inset-0 z-[60] flex items-center justify-center backdrop-blur-sm"
    >
      <div className="bg-cloud shadow-lift animate-pop-in flex flex-col items-center gap-3 rounded-3xl px-8 py-6">
        <Mascot variant="wave" size="h-32 w-32" animation="animate-breathe" />
        <p className="text-primary text-lg font-semibold">Just a sec…</p>
      </div>
    </div>
  );
}
