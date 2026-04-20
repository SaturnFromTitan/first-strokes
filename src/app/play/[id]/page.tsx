"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { LetterGame } from "~/components/letter-game";
import { LoadingPage } from "~/components/loading-page";
import { SuccessScreen } from "~/components/success-screen";
import { Button } from "~/components/ui/button";
import { useFriends } from "~/lib/friend-context";

export default function PlayFriendRoute() {
  const { friends, isLoading: isFriendsLoading } = useFriends();
  const router = useRouter();
  const params = useParams();
  const [completed, setCompleted] = useState(false);

  const friendId = Number(params.id);
  const friend = friends.find((entry) => entry.id === friendId);

  if (isFriendsLoading) {
    return <LoadingPage />;
  }

  if (!friend) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6">
        <p className="text-foreground text-2xl font-bold">Friend not found</p>
        <Button onClick={() => router.push("/play")} className="text-lg">
          Go Back
        </Button>
      </main>
    );
  }

  if (completed) {
    return (
      <SuccessScreen
        friendName={friend.name}
        onHome={() => router.push("/play")}
      />
    );
  }

  return (
    <LetterGame
      friend={friend}
      onComplete={() => setCompleted(true)}
      onExit={() => router.push("/play")}
    />
  );
}
