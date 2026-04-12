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
    <main className="bg-background flex min-h-screen flex-col items-center gap-8 p-6">
      <div className="flex w-full max-w-3xl items-center justify-between">
        <button
          onClick={() => router.push("/home")}
          className="border-border bg-card text-card-foreground flex items-center gap-2 rounded-2xl border-2 px-5 py-3 text-base font-semibold shadow transition-all hover:scale-105 active:scale-95"
        >
          <ArrowLeft className="h-5 w-5" />
          Home
        </button>
        <h1 className="text-primary text-3xl font-bold md:text-4xl">
          Choose a Friend!
        </h1>
        <div className="w-20" />
      </div>

      <div className="grid w-full max-w-2xl grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-10">
        {avatars.map((avatar, index) => (
          <div
            key={avatar.id}
            className="animate-pop-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <button
              onClick={() => router.push(`/play/${avatar.id}`)}
              className="relative aspect-square w-full overflow-hidden rounded-3xl shadow-lg transition-transform duration-300 ease-out hover:-translate-y-2 hover:scale-110 hover:rotate-2 hover:shadow-xl active:scale-95"
            >
              <Image
                src={avatar.image}
                alt={avatar.name}
                fill
                className="object-cover"
                unoptimized // proxy requires auth; Next.js image optimizer can't carry session cookies
              />
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
