"use client";

import { Play, Settings } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { SettingsModal } from "~/components/settings-modal";
import { Button } from "~/components/ui/button";

export function HomeScreen() {
  const router = useRouter();
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <main className="bg-background relative flex min-h-screen flex-col items-center justify-center gap-10 p-6">
      <button
        type="button"
        aria-label="Open settings"
        onClick={() => setSettingsOpen(true)}
        className="bg-cloud text-ink shadow-soft hover:border-primary-soft focus-visible:ring-primary-soft absolute top-5 right-5 flex h-14 w-14 items-center justify-center rounded-full border-2 border-transparent transition-all hover:scale-105 focus-visible:ring-4 focus-visible:outline-none active:scale-95"
      >
        <Settings className="h-6 w-6" />
      </button>

      <div className="flex flex-col items-center gap-3">
        <h1 className="animate-float text-primary text-5xl font-bold tracking-tight md:text-7xl">
          First Strokes
        </h1>
      </div>

      <Button
        onClick={() => router.push("/play")}
        className="flex-col gap-4 rounded-[2rem] px-16 py-10 text-3xl md:px-24 md:py-14 md:text-4xl"
      >
        <Play className="h-16 w-16 md:h-20 md:w-20" />
        <span>Play</span>
      </Button>

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </main>
  );
}
