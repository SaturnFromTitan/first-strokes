"use client";

import { Home } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

interface SuccessScreenProps {
  avatarName: string;
  onHome: () => void;
}

const CONFETTI_COLORS = [
  "hsl(262, 60%, 55%)",
  "hsl(36, 100%, 60%)",
  "hsl(160, 60%, 50%)",
  "hsl(340, 70%, 60%)",
  "hsl(200, 70%, 55%)",
];

interface ConfettiPiece {
  id: number;
  left: number;
  color: string;
  delay: number;
  duration: number;
  size: number;
}

interface SparklePiece {
  id: number;
  left: number;
  top: number;
}

function generateConfetti(): ConfettiPiece[] {
  return Array.from({ length: 30 }, (_, index) => ({
    id: index,
    left: Math.random() * 100,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]!,
    delay: Math.random() * 2,
    duration: 2 + Math.random() * 3,
    size: 8 + Math.random() * 12,
  }));
}

function generateSparkles(): SparklePiece[] {
  return Array.from({ length: 6 }, (_, index) => ({
    id: index,
    left: 15 + Math.random() * 70,
    top: 15 + Math.random() * 70,
  }));
}

const REWARD_COUNT = 6;

function CelebrationEffects({
  confetti,
  sparkles,
}: {
  confetti: ConfettiPiece[];
  sparkles: SparklePiece[];
}) {
  return (
    <>
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="animate-confetti pointer-events-none absolute top-0 rounded-full"
          style={{
            left: `${piece.left}%`,
            width: piece.size,
            height: piece.size,
            backgroundColor: piece.color,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
          }}
        />
      ))}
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
  avatarName: _avatarName,
  onHome,
}: SuccessScreenProps) {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [sparkles, setSparkles] = useState<SparklePiece[]>([]);
  const [rewardId, setRewardId] = useState(0);

  useEffect(() => {
    setConfetti(generateConfetti());
    setSparkles(generateSparkles());
    setRewardId(Math.floor(Math.random() * REWARD_COUNT));
  }, []);

  return (
    <main className="bg-background relative flex min-h-screen flex-col items-center justify-center gap-8 overflow-hidden p-6 select-none">
      <audio src="/assets/sounds/barking-puppy.mp3" autoPlay />
      <CelebrationEffects confetti={confetti} sparkles={sparkles} />

      <div className="animate-bounce-in border-primary bg-card relative h-56 w-56 overflow-hidden rounded-3xl border-4 shadow-2xl sm:h-72 sm:w-72">
        <Image
          src={`/assets/images/rewards/${rewardId}.webp`}
          alt="A happy little puppy celebrating your success"
          fill
          sizes="(min-width: 640px) 288px, 224px"
          className="object-cover"
        />
      </div>

      <div className="animate-bounce-in flex flex-col items-center gap-4">
        <h1 className="text-primary text-center text-4xl font-bold text-balance sm:text-6xl">
          Amazing Job!
        </h1>
      </div>

      <button
        onClick={onHome}
        className="animate-bounce-in bg-primary text-primary-foreground z-10 flex items-center gap-3 rounded-2xl px-10 py-4 text-xl font-bold shadow-lg transition-all hover:scale-105 active:scale-95"
      >
        <Home className="h-6 w-6" />
        Play Again
      </button>
    </main>
  );
}
