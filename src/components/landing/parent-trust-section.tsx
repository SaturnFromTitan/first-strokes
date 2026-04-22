import Link from "next/link";
import { Check } from "lucide-react";

import { SectionContainer } from "~/components/landing/section-container";

const TRUST_POINTS = [
  "No ads — ever.",
  "Your friend photos stay private.",
  "Made for kids 2–6.",
  "Short plays. When you're done, you're done.",
];

export function ParentTrustSection() {
  return (
    <SectionContainer
      labelledBy="parents-heading"
      className="flex flex-col items-center gap-8"
    >
      <h2
        id="parents-heading"
        className="text-ink text-center text-3xl font-bold text-balance md:text-5xl"
      >
        A safe place to play and learn
      </h2>

      <ul className="bg-cloud border-fog flex w-full max-w-2xl flex-col gap-4 rounded-3xl border-2 p-8 shadow-[var(--shadow-soft)]">
        {TRUST_POINTS.map((point) => (
          <li key={point} className="flex items-start gap-3">
            <span
              className="bg-mint/20 text-mint mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full"
              aria-hidden="true"
            >
              <Check className="h-4 w-4" strokeWidth={3} />
            </span>
            <span className="text-ink text-base md:text-lg">{point}</span>
          </li>
        ))}
      </ul>

      <p className="text-muted-foreground text-center text-sm">
        Read the full{" "}
        <Link
          href="/privacy"
          className="hover:text-foreground underline underline-offset-2 transition-colors"
        >
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link
          href="/terms"
          className="hover:text-foreground underline underline-offset-2 transition-colors"
        >
          Terms of Service
        </Link>
        .
      </p>
    </SectionContainer>
  );
}
