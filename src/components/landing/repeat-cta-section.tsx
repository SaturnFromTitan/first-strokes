"use client";

import { useEffect, useState } from "react";

import { Mascot } from "~/components/mascot";
import { GoogleSignInButton } from "~/components/ui/google-signin-button";
import { SectionContainer } from "~/components/landing/section-container";

interface SparklePiece {
  id: number;
  left: number;
  top: number;
}

function generateSparkles(): SparklePiece[] {
  return Array.from({ length: 5 }, (_, index) => ({
    id: index,
    left: 10 + Math.random() * 80,
    top: 5 + Math.random() * 90,
  }));
}

export function RepeatCtaSection() {
  const [sparkles, setSparkles] = useState<SparklePiece[]>([]);

  useEffect(() => {
    setSparkles(generateSparkles());
  }, []);

  return (
    <SectionContainer
      labelledBy="repeat-cta-heading"
      className="flex flex-col items-center gap-6 text-center"
    >
      <div className="relative flex h-48 w-48 items-center justify-center md:h-64 md:w-64">
        {sparkles.map((piece) => (
          <div
            key={`sparkle-${piece.id}`}
            className="animate-sparkle pointer-events-none absolute"
            style={{
              left: `${piece.left}%`,
              top: `${piece.top}%`,
              animationDelay: `${piece.id * 0.3}s`,
            }}
            aria-hidden="true"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="hsl(42, 100%, 62%)"
            >
              <path d="M12 0L14.59 8.41L23 12L14.59 15.59L12 24L9.41 15.59L1 12L9.41 8.41L12 0Z" />
            </svg>
          </div>
        ))}
        <Mascot
          variant="cheer"
          size="h-40 w-40 md:h-52 md:w-52"
          animation="animate-mascot-dance"
          className="select-none"
        />
      </div>

      <h2
        id="repeat-cta-heading"
        className="text-ink text-3xl font-bold text-balance md:text-5xl"
      >
        Ready to type your favorite names?
      </h2>

      <p className="text-muted-foreground max-w-xl text-lg text-balance md:text-xl">
        Sign in with Google. Add one friend. Go!
      </p>

      <GoogleSignInButton />

      <p className="text-muted-foreground text-sm">Momo&apos;s waiting.</p>
    </SectionContainer>
  );
}
