"use client";

import { Home } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

import type { Avatar } from "~/lib/avatar-context";

interface LetterGameProps {
  avatar: Avatar;
  onComplete: () => void;
  onHome: () => void;
}

export function LetterGame({ avatar, onComplete, onHome }: LetterGameProps) {
  const letters = avatar.name.toUpperCase().split("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [completedLetters, setCompletedLetters] = useState<boolean[]>(
    new Array(letters.length).fill(false),
  );
  const [wiggleIndex, setWiggleIndex] = useState<number | null>(null);
  const [isRumbling, setIsRumbling] = useState(false);

  const handleKeyPress = useCallback(
    (event: KeyboardEvent) => {
      if (activeIndex >= letters.length) {
        return;
      }
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key.length !== 1) return;

      const pressedKey = event.key.toUpperCase();
      if (pressedKey === letters[activeIndex]) {
        const nextCompleted = [...completedLetters];
        nextCompleted[activeIndex] = true;
        setCompletedLetters(nextCompleted);
        setWiggleIndex(activeIndex);

        const nextIndex = activeIndex + 1;
        if (nextIndex >= letters.length) {
          setTimeout(() => onComplete(), 600);
        } else {
          setActiveIndex(nextIndex);
        }
      } else {
        setIsRumbling(false);
        setTimeout(() => setIsRumbling(true), 0);
      }
    },
    [activeIndex, letters, completedLetters, onComplete],
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [handleKeyPress]);

  useEffect(() => {
    if (wiggleIndex !== null) {
      const timeout = setTimeout(() => setWiggleIndex(null), 500);
      return () => clearTimeout(timeout);
    }
  }, [wiggleIndex]);

  useEffect(() => {
    if (!isRumbling) return;
    const id = setTimeout(() => setIsRumbling(false), 200);
    return () => clearTimeout(id);
  }, [isRumbling]);

  return (
    <main className="bg-background flex min-h-screen flex-col items-center gap-10 p-6">
      <div className="flex w-full max-w-3xl items-center">
        <button
          onClick={onHome}
          className="border-border bg-card text-card-foreground flex items-center gap-2 rounded-2xl border-2 px-5 py-3 text-base font-semibold shadow transition-all hover:scale-105 active:scale-95"
        >
          <Home className="h-5 w-5" />
          Home
        </button>
      </div>

      <div
        className={`flex flex-col items-center justify-center gap-10 ${isRumbling ? "animate-rumble" : ""}`}
      >
        <div className="border-primary bg-card relative h-40 w-40 overflow-hidden rounded-3xl border-4 shadow-xl sm:h-52 sm:w-52">
          <Image
            src={avatar.image}
            alt={avatar.name}
            fill
            className="object-cover"
            unoptimized
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
          {letters.map((letter, index) => {
            const isCompleted = completedLetters[index];
            const isActive = index === activeIndex && !isCompleted;
            const isWiggling = wiggleIndex === index;

            let colorClass = "text-[hsl(var(--game-gray))]";
            if (isCompleted) {
              colorClass = "text-[hsl(var(--game-green))]";
            } else if (isActive) {
              colorClass = "text-[hsl(var(--game-purple))]";
            }

            return (
              <span
                key={`${letter}-${index}`}
                className={`inline-block text-5xl font-bold transition-all duration-300 sm:text-7xl md:text-8xl ${colorClass} ${
                  isWiggling ? "animate-wiggle" : ""
                } ${isCompleted ? "animate-pop-in" : ""} ${
                  isActive ? "scale-110" : ""
                }`}
              >
                {letter}
              </span>
            );
          })}
        </div>

        <p className="text-muted-foreground text-lg font-medium">
          {activeIndex < letters.length
            ? `Press the letter "${letters[activeIndex]}" on your keyboard`
            : "Great job!"}
        </p>
      </div>
    </main>
  );
}
