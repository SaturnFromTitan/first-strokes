"use client";

import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { LoadingPage } from "~/components/loading-page";
import { useAvatars } from "~/lib/avatar-context";

export function AvatarGrid() {
  const { avatars, isLoading } = useAvatars();
  const router = useRouter();

  if (isLoading) {
    return <LoadingPage />;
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
        {avatars.map((avatar) => (
          <button
            key={avatar.id}
            onClick={() => router.push(`/play/${avatar.id}`)}
            className="flex flex-col items-center gap-3 transition-transform duration-300 ease-out hover:-translate-y-2 hover:scale-105 active:scale-95"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-3xl shadow-lg">
              <Image
                src={avatar.image}
                alt={avatar.name}
                fill
                className="object-cover"
                unoptimized // proxy requires auth; Next.js image optimizer can't carry session cookies
              />
            </div>
            <span className="text-ink text-lg font-semibold md:text-xl">
              {avatar.name}
            </span>
          </button>
        ))}
      </div>
    </main>
  );
}
