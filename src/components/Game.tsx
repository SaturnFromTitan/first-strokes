"use client";

import styles from "~/components/Game.module.css";

import { useState, useEffect, useRef } from "react";
import Success from "~/components/Reward";

enum LetterStatus {
  Correct = "correct",
  Active = "active",
  Pending = "pending",
}

function getLetterStatus(
  letterPosition: number,
  gamePosition: number,
): LetterStatus {
  if (letterPosition < gamePosition) {
    return LetterStatus.Correct;
  } else if (letterPosition === gamePosition) {
    return LetterStatus.Active;
  } else {
    return LetterStatus.Pending;
  }
}

export default function Game({ subject }: { subject: string }) {
  const [isRumbling, setIsRumbling] = useState(false);
  const [gamePosition, setGamePosition] = useState(0);
  const isSolved = gamePosition >= subject.length;
  const ref = useRef({ subject, gamePosition });
  ref.current = { subject, gamePosition };

  const listItems = subject
    .split("")
    .map((letter, letterPosition) => (
      <Letter
        key={letterPosition}
        letter={letter}
        letterStatus={getLetterStatus(letterPosition, gamePosition)}
      />
    ));

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      // ignore modifier keys
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      // ignores special keys like escape, tab, etc.
      if (event.key.length !== 1) return;

      const { subject, gamePosition } = ref.current;
      const currentLetter = subject[gamePosition];
      // means the game is finished
      if (!currentLetter) return;

      if (event.key.toLowerCase() === currentLetter.toLowerCase()) {
        setGamePosition((prev) => prev + 1);
      } else {
        // to restart the rumble if a wrong key is pressed while rumbling
        setIsRumbling(false);
        setTimeout(() => setIsRumbling(true), 0);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!isRumbling) return;
    const id = setTimeout(() => setIsRumbling(false), 200);
    return () => clearTimeout(id);
  }, [isRumbling]);

  return isSolved ? (
    <Success />
  ) : (
    <ul
      className={`flex flex-row items-center justify-center ${isRumbling && styles.rumble}`}
    >
      {listItems}
    </ul>
  );
}

function Letter({
  letter,
  letterStatus,
}: {
  letter: string;
  letterStatus: LetterStatus;
}) {
  const colorClass = {
    [LetterStatus.Correct]: "text-green-500",
    [LetterStatus.Active]: "text-purple-400",
    [LetterStatus.Pending]: "text-gray-300",
  }[letterStatus];
  return (
    <li
      className={`text-9xl tracking-[.5em] uppercase select-none ${colorClass}`}
    >
      {letter}
    </li>
  );
}
