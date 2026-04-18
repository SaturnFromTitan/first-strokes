"use client";

import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { LoadingPage } from "~/components/loading-page";
import { Mascot } from "~/components/mascot";
import { Button } from "~/components/ui/button";
import { useAvatars } from "~/lib/avatar-context";

export function AvatarGrid() {
  const { avatars, isLoading } = useAvatars();
  const router = useRouter();

  if (isLoading) {
    return <LoadingPage />;
  }

  const activeFriends = avatars.filter((a) => a.isActive);

  if (activeFriends.length === 0) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <div className="bg-ink/30 absolute inset-0 backdrop-blur-sm" />
        <div className="bg-cloud shadow-lift relative z-10 flex w-full max-w-md flex-col items-center gap-5 rounded-3xl p-6 sm:p-8">
          <Mascot variant="sign" size="h-24 w-24" animation="animate-float" />
          <h2 className="text-ink text-center text-2xl font-bold">
            Set up your friends first!
          </h2>
          <p className="text-muted-foreground text-center text-base font-medium">
            Add some friends and family so your child can learn to spell their
            names.
          </p>
          <Button onClick={() => router.push("/configure")} className="text-lg">
            Configure Friends
          </Button>
        </div>
      </div>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-6">
      <button
        onClick={() => router.push("/home")}
        aria-label="Home"
        className="border-border bg-card text-card-foreground absolute top-5 left-5 flex h-14 w-14 items-center justify-center rounded-2xl border-2 shadow transition-all hover:scale-105 active:scale-95"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>

      <div className="grid w-full max-w-3xl grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8">
        {activeFriends.map((avatar) => (
          <button
            key={avatar.id}
            onClick={() => router.push(`/play/${avatar.id}`)}
            className="flex flex-col items-center gap-3 transition-transform duration-300 ease-out hover:-translate-y-2 hover:scale-105 active:scale-95"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-3xl shadow-lg">
              {avatar.image ? (
                <Image
                  src={avatar.image}
                  alt={avatar.name}
                  fill
                  className="object-cover"
                  unoptimized
                />
              ) : (
                <Mascot
                  variant="sign"
                  size="h-full w-full"
                  className="bg-muted p-4"
                />
              )}
            </div>
          </button>
        ))}
      </div>
    </main>
  );
}
