"use client";

import { useState } from "react";

import Selection from "~/components/Selection";
import Game from "~/components/Game";

export default function HomePage() {
  const [subject, setSubject] = useState<string | null>(null);

  function startGame(subject: string) {
    setSubject(subject);
    document.documentElement
      .requestFullscreen({ navigationUI: "hide" })
      .catch((err) => console.error(err));
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center">
      {subject === null ? (
        <Selection onClick={startGame} />
      ) : (
        <Game subject={subject} />
      )}
    </main>
  );
}
