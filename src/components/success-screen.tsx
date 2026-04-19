"use client";

import { Home } from "lucide-react";
import { useEffect, useState } from "react";

import { Mascot } from "~/components/mascot";
import { Button } from "~/components/ui/button";
import { playSuccessJingle } from "~/lib/sound";

interface SuccessScreenProps {
  friendName: string;
  onHome: () => void;
}

interface SparklePiece {
  id: number;
  left: number;
  top: number;
}

function generateSparkles(): SparklePiece[] {
  return Array.from({ length: 6 }, (_, index) => ({
    id: index,
    left: 15 + Math.random() * 70,
    top: 15 + Math.random() * 70,
  }));
}

function CelebrationEffects({ sparkles }: { sparkles: SparklePiece[] }) {
  return (
    <>
      {sparkles.map((piece) => (
        <div
          key={`sparkle-${piece.id}`}
          className="animate-sparkle pointer-events-none absolute text-3xl"
          style={{
            left: `${piece.left}%`,
            top: `${piece.top}%`,
            animationDelay: `${piece.id * 0.3}s`,
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="hsl(36, 100%, 60%)"
          >
            <path d="M12 0L14.59 8.41L23 12L14.59 15.59L12 24L9.41 15.59L1 12L9.41 8.41L12 0Z" />
          </svg>
        </div>
      ))}
    </>
  );
}

export function SuccessScreen({
  friendName: _friendName,
  onHome,
}: SuccessScreenProps) {
  const [sparkles, setSparkles] = useState<SparklePiece[]>([]);

  useEffect(() => {
    setSparkles(generateSparkles());
    playSuccessJingle();
  }, []);

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-8 overflow-hidden p-6 select-none">
      <CelebrationEffects sparkles={sparkles} />

      <Mascot
        variant="dance"
        size="h-56 w-56 sm:h-72 sm:w-72"
        animation="animate-mascot-dance"
      />

      <Button
        onClick={onHome}
        aria-label="Play Again"
        className="z-10 h-16 min-h-0 w-16 rounded-full p-0 md:h-20 md:min-h-0 md:w-20"
      >
        <Home className="h-8 w-8" />
      </Button>
    </main>
  );
}
