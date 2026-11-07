"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

import { Mascot } from "~/components/mascot";
import type { MascotVariant } from "~/components/mascot";
import type { Friend } from "~/lib/friend-context";
import {
  playCorrectLetter,
  playGameStart,
  playWordComplete,
  playWrongLetter,
} from "~/lib/sound";

interface LetterGameProps {
  friend: Friend;
  onComplete: () => void;
  onExit: () => void;
}

export function LetterGame({ friend, onComplete, onExit }: LetterGameProps) {
  const letters = friend.name.toUpperCase().split("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [completedLetters, setCompletedLetters] = useState<boolean[]>(
    new Array(letters.length).fill(false),
  );
  const [wiggleIndex, setWiggleIndex] = useState<number | null>(null);
  const [isRumbling, setIsRumbling] = useState(false);
  const [mascotVariant, setMascotVariant] = useState<MascotVariant>("idle");

  const handleKeyPress = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onExit();
        return;
      }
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
        setMascotVariant("cheer");

        const nextIndex = activeIndex + 1;
        setActiveIndex(nextIndex);
        if (nextIndex >= letters.length) {
          playWordComplete(activeIndex);
          setTimeout(() => onComplete(), 600);
        } else {
          playCorrectLetter(activeIndex);
        }
      } else {
        playWrongLetter();
        setIsRumbling(false);
        setTimeout(() => setIsRumbling(true), 0);
        setMascotVariant("peek");
      }
    },
    [
      activeIndex,
      letters,
      completedLetters,
      onComplete,
      onExit,
      setActiveIndex,
    ],
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [handleKeyPress]);

  useEffect(() => {
    playGameStart();
  }, []);

  useEffect(() => {
    const prev = document.body.style.cursor;
    document.body.style.cursor = "none";
    return () => {
      document.body.style.cursor = prev;
    };
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) onExit();
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, [onExit]);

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

  useEffect(() => {
    if (mascotVariant === "idle") return;
    const duration = mascotVariant === "cheer" ? 600 : 500;
    const id = setTimeout(() => setMascotVariant("idle"), duration);
    return () => clearTimeout(id);
  }, [mascotVariant]);

  return (
    <main className="pointer-events-none flex min-h-screen cursor-none flex-col items-center justify-center gap-8 p-6 select-none">
      <div
        className={`flex flex-col items-center justify-center gap-8 ${isRumbling ? "animate-rumble" : ""}`}
      >
        <div className="border-primary bg-card relative h-48 w-48 overflow-hidden rounded-3xl border-4 shadow-xl sm:h-60 sm:w-60">
          {friend.image ? (
            <Image
              src={friend.image}
              alt={friend.name}
              fill
              className="object-cover"
              draggable={false}
              unoptimized
              priority
            />
          ) : (
            <Mascot
              variant="sign"
              size="h-full w-full"
              className="p-4"
              priority
            />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
          {letters.map((letter, index) => {
            const isCompleted = completedLetters[index];
            const isActive = index === activeIndex && !isCompleted;
            const isWiggling = wiggleIndex === index;

            let colorClass = "text-ink/30";
            if (isCompleted) {
              colorClass = "text-mint";
            } else if (isActive) {
              colorClass = "text-primary";
            }

            return (
              <span
                key={`${letter}-${index}`}
                aria-label={`${letter}${isCompleted ? ", completed" : isActive ? ", next" : ""}`}
                className={`inline-block text-5xl font-bold transition-all duration-300 sm:text-7xl ${colorClass} ${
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

        <Mascot
          variant={mascotVariant}
          size="h-28 w-28 md:h-40 md:w-40"
          animation={mascotVariant === "idle" ? "animate-float" : ""}
        />
      </div>
    </main>
  );
}
