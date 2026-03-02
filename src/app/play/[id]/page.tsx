"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { LetterGame } from "~/components/letter-game";
import { LoadingPage } from "~/components/loading-page";
import { SuccessScreen } from "~/components/success-screen";
import { useAvatars } from "~/lib/avatar-context";
import { useRequireAuth } from "~/hooks/use-require-auth";

export default function PlayAvatarRoute() {
  const { user, isLoading } = useRequireAuth();
  const { avatars, isLoading: isAvatarsLoading } = useAvatars();
  const router = useRouter();
  const params = useParams();
  const [completed, setCompleted] = useState(false);

  const avatarId = Number(params.id);
  const avatar = avatars.find((entry) => entry.id === avatarId);

  if (isLoading || isAvatarsLoading || !user) {
    return <LoadingPage />;
  }

  if (!avatar) {
    return (
      <main className="bg-background flex min-h-screen flex-col items-center justify-center gap-6 p-6">
        <p className="text-foreground text-2xl font-bold">Avatar not found</p>
        <button
          onClick={() => router.push("/play")}
          className="bg-primary text-primary-foreground rounded-2xl px-8 py-4 text-lg font-bold shadow-lg transition-all hover:scale-105 active:scale-95"
        >
          Go Back
        </button>
      </main>
    );
  }

  if (completed) {
    return (
      <SuccessScreen
        avatarName={avatar.name}
        onHome={() => router.push("/play")}
      />
    );
  }

  return (
    <LetterGame
      avatar={avatar}
      onComplete={() => setCompleted(true)}
      onHome={() => router.push("/play")}
    />
  );
}
