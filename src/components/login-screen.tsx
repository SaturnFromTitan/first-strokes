"use client";

import Image from "next/image";

import { LegalLinks } from "~/components/legal-links";
import { useAuth } from "~/lib/auth-context";
import { KeyRound } from "lucide-react";

function GoogleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

export function LoginScreen() {
  const { signInWithGoogle, isAuthDisabled } = useAuth();

  return (
    <main className="bg-background flex min-h-screen flex-col items-center justify-center gap-6 p-6">
      <div className="animate-float relative h-48 w-48 md:h-64 md:w-64">
        <Image
          src="/assets/images/mascot.webp"
          alt="Friendly purple monkey mascot"
          fill
          sizes="(min-width: 768px) 256px, 192px"
          className="rounded-3xl object-contain"
          priority
        />
      </div>

      <div className="flex flex-col items-center gap-3">
        <h1 className="text-primary text-5xl font-bold tracking-tight md:text-7xl">
          First Strokes
        </h1>
        <p className="text-muted-foreground text-xl font-medium md:text-2xl">
          Learn your letters, one key at a time!
        </p>
      </div>

      <div className="flex gap-3">
        {["F", "U", "N"].map((letter, index) => (
          <span
            key={letter}
            className="animate-pop-in bg-primary text-primary-foreground inline-flex h-16 w-16 items-center justify-center rounded-2xl text-3xl font-bold shadow-lg md:h-20 md:w-20 md:text-4xl"
            style={{ animationDelay: `${index * 0.15}s` }}
          >
            {letter}
          </span>
        ))}
      </div>

      <button
        onClick={signInWithGoogle}
        className="border-border bg-card text-card-foreground mt-2 flex items-center gap-3 rounded-2xl border-2 px-8 py-4 text-lg font-semibold shadow-lg transition-all hover:scale-105 hover:shadow-xl active:scale-95"
      >
        {isAuthDisabled ? (
          <>
            <KeyRound />
            Sign in (dev)
          </>
        ) : (
          <>
            <GoogleIcon />
            Sign in with Google
          </>
        )}
      </button>

      <div className="mt-2">
        <LegalLinks />
      </div>
    </main>
  );
}
