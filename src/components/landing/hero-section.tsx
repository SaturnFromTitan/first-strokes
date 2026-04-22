"use client";

import { Mascot } from "~/components/mascot";
import { GoogleSignInButton } from "~/components/ui/google-signin-button";
import { SectionContainer } from "~/components/landing/section-container";

const LETTER_TILES = ["F", "U", "N"] as const;

export function HeroSection() {
  return (
    <SectionContainer
      labelledBy="hero-heading"
      className="flex flex-col items-center gap-6 py-12 text-center md:py-20"
    >
      <Mascot
        variant="wave"
        size="h-40 w-40 md:h-56 md:w-56"
        className="select-none"
        priority
      />

      <div className="flex gap-3">
        {LETTER_TILES.map((letter, index) => (
          <span
            key={letter}
            className="animate-pop-in bg-primary text-primary-foreground inline-flex h-14 w-14 items-center justify-center rounded-2xl text-2xl font-bold shadow-[var(--shadow-lift)] md:h-16 md:w-16 md:text-3xl"
            style={{ animationDelay: `${index * 0.15}s` }}
          >
            {letter}
          </span>
        ))}
      </div>

      <h1
        id="hero-heading"
        className="text-ink text-4xl font-bold tracking-tight text-balance md:text-6xl"
      >
        Learn typing names — with <span className="text-primary">Momo</span>.
      </h1>

      <p className="text-muted-foreground max-w-2xl text-lg font-medium text-balance md:text-xl">
        Type the names you love — family, pets, plushies. Momo cheers every key.
      </p>

      <GoogleSignInButton />

      <p className="text-ink text-base font-semibold md:text-lg">
        Free · No ads · Short-lived Fun
      </p>
    </SectionContainer>
  );
}
