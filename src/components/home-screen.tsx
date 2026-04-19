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

  useEffect(() => {
    if (document.fullscreenElement) void document.exitFullscreen?.();
  }, []);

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
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-6">
      <div className="flex flex-col items-center gap-6">
        <Mascot
          variant={waving ? "wave" : "idle"}
          size="h-48 w-48 md:h-64 md:w-64"
          animation={waving ? "animate-wiggle-loop" : "animate-float"}
        />

        <div className="flex items-center gap-8">
          <Button
            onClick={() => {
              void document.documentElement.requestFullscreen?.();
              router.push("/play");
            }}
            aria-label="Play"
            className="h-20 min-h-0 w-20 rounded-full p-0 md:h-24 md:min-h-0 md:w-24"
          >
            <Play className="h-10 w-10 md:h-12 md:w-12" />
          </Button>

          <Button
            variant="secondary"
            onClick={() => setSettingsOpen(true)}
            aria-label="Open settings"
            className="text-primary h-20 min-h-0 w-20 rounded-full p-0 md:h-24 md:min-h-0 md:w-24"
          >
            <Settings className="h-10 w-10 md:h-12 md:w-12" />
          </Button>
        </div>
      </div>

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </main>
  );
}
