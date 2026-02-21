"use client";

import { useState, useEffect } from "react";
import Success from "~/components/Success";

type LetterStatus = "correct" | "active" | "pending";

function getLetterStatus(
  letterPosition: number,
  gamePosition: number,
): LetterStatus {
  if (letterPosition < gamePosition) {
    return "correct";
  } else if (letterPosition === gamePosition) {
    return "active";
  } else {
    return "pending";
  }
}

export default function Game({ subject }: { subject: string }) {
  const [gamePosition, setGamePosition] = useState(0);
  const isSolved = gamePosition >= subject.length;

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
      const currentLetter = subject[gamePosition];
      if (!currentLetter) return;

      if (event.key.toLowerCase() === currentLetter.toLowerCase()) {
        setGamePosition((prev) => prev + 1);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [subject, gamePosition]); // TODO: try to make a mistake here

  return isSolved ? (
    <Success />
  ) : (
    <ul className="flex flex-row items-center justify-center">{listItems}</ul>
  );
}

function Letter({
  letter,
  letterStatus,
}: {
  letter: string;
  letterStatus: LetterStatus;
}) {
  const colorClass =
    letterStatus == "correct"
      ? "text-green-500"
      : letterStatus == "active"
        ? "text-purple-400"
        : "text-gray-300";
  return (
    <li className={`text-9xl tracking-[.5em] uppercase ${colorClass}`}>
      {letter}
    </li>
  );
}
