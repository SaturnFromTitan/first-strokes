"use client";

import { Loader2 } from "lucide-react";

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
      <Loader2 className="text-primary h-12 w-12 animate-spin" />
    </div>
  );
}
