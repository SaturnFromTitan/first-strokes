"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { LetterGame } from "~/components/letter-game";
import { SuccessScreen } from "~/components/success-screen";
import { useAuth } from "~/lib/auth-context";
import { useAvatars } from "~/lib/avatar-context";

export default function PlayAvatarRoute() {
  const { user, isLoading } = useAuth();
  const { avatars } = useAvatars();
  const router = useRouter();
  const params = useParams();
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/");
    }
  }, [user, isLoading, router]);

  const avatarId = Number(params.id);
  const avatar = avatars.find((entry) => entry.id === avatarId);

  if (isLoading || !user) {
    return (
      <main className="bg-background flex min-h-screen items-center justify-center">
        <div className="animate-float text-primary text-4xl font-semibold">
          Loading...
        </div>
      </main>
    );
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
