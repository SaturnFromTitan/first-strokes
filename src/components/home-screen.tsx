"use client";

import { Play, Settings } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Mascot } from "~/components/mascot";
import { SettingsModal } from "~/components/settings-modal";
import { Button } from "~/components/ui/button";

const WAVE_DURATION = 900;
const IDLE_WAVE_DELAY = 10_000;
const INITIAL_WAVE_DELAY = 2_000;

export function HomeScreen() {
  const router = useRouter();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [waving, setWaving] = useState(false);
  const settingsOpenRef = useRef(false);

  useEffect(() => {
    settingsOpenRef.current = settingsOpen;
  }, [settingsOpen]);

  useEffect(() => {
    if (document.fullscreenElement) void document.exitFullscreen?.();
  }, []);

  useEffect(() => {
    const timeouts = new Set<ReturnType<typeof setTimeout>>();
    let cancelled = false;

    const schedule = (fn: () => void, ms: number) => {
      const id = setTimeout(() => {
        timeouts.delete(id);
        if (!cancelled) fn();
      }, ms);
      timeouts.add(id);
    };

    const wave = () => {
      // Skip while Momo hidden — tab backgrounded or settings modal covering stage.
      if (document.hidden || settingsOpenRef.current) {
        scheduleNext();
        return;
      }
      setWaving(true);
      schedule(() => setWaving(false), WAVE_DURATION);
      schedule(scheduleNext, WAVE_DURATION);
    };

    const scheduleNext = () => schedule(wave, IDLE_WAVE_DELAY);

    schedule(wave, INITIAL_WAVE_DELAY);

    return () => {
      cancelled = true;
      for (const id of timeouts) clearTimeout(id);
      timeouts.clear();
    };
  }, []);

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
