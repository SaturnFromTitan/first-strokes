"use client";

import { useState } from "react";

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
  const listItems = subject
    .split("")
    .map((letter, letterPosition) => (
      <Letter
        key={letterPosition}
        letter={letter}
        letterStatus={getLetterStatus(letterPosition, gamePosition)}
      />
    ));

  return (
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
