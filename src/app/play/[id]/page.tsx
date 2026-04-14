"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { LetterGame } from "~/components/letter-game";
import { LoadingPage } from "~/components/loading-page";
import { SuccessScreen } from "~/components/success-screen";
import { Button } from "~/components/ui/button";
import { useAvatars } from "~/lib/avatar-context";

export default function PlayAvatarRoute() {
  const { avatars, isLoading: isAvatarsLoading } = useAvatars();
  const router = useRouter();
  const params = useParams();
  const [completed, setCompleted] = useState(false);

  const avatarId = Number(params.id);
  const avatar = avatars.find((entry) => entry.id === avatarId);

  if (isAvatarsLoading) {
    return <LoadingPage />;
  }

  if (!avatar) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6">
        <p className="text-foreground text-2xl font-bold">Avatar not found</p>
        <Button onClick={() => router.push("/play")} className="text-lg">
          Go Back
        </Button>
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

  return <LetterGame avatar={avatar} onComplete={() => setCompleted(true)} />;
}
