"use client";

import { Play, Settings } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { Mascot } from "~/components/mascot";
import { SettingsModal } from "~/components/settings-modal";
import { Button } from "~/components/ui/button";

const WAVE_DURATION = 900;
const IDLE_WAVE_DELAY = 10_000;
const INITIAL_WAVE_DEALY = 2_000;

export function HomeScreen() {
  const router = useRouter();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [waving, setWaving] = useState(false);
  const wavingRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerWave = useCallback(() => {
    if (wavingRef.current) return;
    wavingRef.current = true;
    setWaving(true);
    setTimeout(() => {
      wavingRef.current = false;
      setWaving(false);
    }, WAVE_DURATION);
  }, []);

  const resetIdleTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      triggerWave();
      // After auto-wave finishes, start next idle timer
      setTimeout(() => resetIdleTimer(), WAVE_DURATION);
    }, IDLE_WAVE_DELAY);
  }, [triggerWave]);

  // First wave after 1s, then start idle timer
  useEffect(() => {
    const initial = setTimeout(() => {
      triggerWave();
      setTimeout(() => resetIdleTimer(), WAVE_DURATION);
    }, INITIAL_WAVE_DEALY);
    return () => {
      clearTimeout(initial);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [triggerWave, resetIdleTimer]);

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-8 p-6">
      <button
        type="button"
        aria-label="Open settings"
        onClick={() => setSettingsOpen(true)}
        className="bg-cloud text-ink shadow-soft hover:border-primary-soft focus-visible:ring-primary-soft absolute top-5 right-5 flex h-14 w-14 items-center justify-center rounded-full border-2 border-transparent transition-all hover:scale-105 focus-visible:ring-4 focus-visible:outline-none active:scale-95"
      >
        <Settings className="h-6 w-6" />
      </button>

      <div className="flex flex-col items-center gap-6">
        <Mascot
          variant={waving ? "wave" : "idle"}
          size="h-48 w-48 md:h-64 md:w-64"
          animation={waving ? "animate-wiggle-loop" : "animate-float"}
        />

        <Button
          onClick={() => router.push("/play")}
          aria-label="Play"
          className="h-20 min-h-0 w-20 rounded-full p-0 md:h-24 md:min-h-0 md:w-24"
        >
          <Play className="h-10 w-10 md:h-12 md:w-12" />
        </Button>
      </div>

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </main>
  );
}
