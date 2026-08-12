"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { LoadingPage } from "~/components/loading-page";
import { Mascot } from "~/components/mascot";
import { Button } from "~/components/ui/button";
import { NavIconButton } from "~/components/ui/nav-icon-button";
import { useFriends } from "~/lib/friend-context";
import { usePending } from "~/lib/pending-context";

export function FriendGrid() {
  const { friends, isLoading, isPlayHistoryReady, isFriendOnCooldown } =
    useFriends();
  const { navigate } = usePending();
  const router = useRouter();

  const activeFriends = friends.filter((f) => f.isActive);

  useEffect(() => {
    router.prefetch("/home");
    router.prefetch("/configure");
    for (const friend of friends) {
      if (friend.isActive && !isFriendOnCooldown(friend.id)) {
        router.prefetch(`/play/${friend.id}`);
      }
    }
  }, [friends, isFriendOnCooldown, router]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") navigate("/home");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) navigate("/home");
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, [navigate]);

  if (isLoading || !isPlayHistoryReady) {
    return <LoadingPage />;
  }

  if (activeFriends.length === 0) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <div className="bg-ink/30 absolute inset-0 backdrop-blur-sm" />
        <div className="bg-cloud shadow-lift relative z-10 flex w-full max-w-md flex-col items-center gap-5 rounded-3xl p-6 sm:p-8">
          <Mascot variant="sign" size="h-48 w-48" animation="animate-float" />
          <h2 className="text-ink mb-5 text-center text-2xl font-bold">
            Set up your friends first!
          </h2>
          <Button onClick={() => navigate("/configure")} className="text-lg">
            Configure
          </Button>
        </div>
      </div>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-6">
      <NavIconButton
        aria-label="Home"
        onClick={() => navigate("/home")}
        className="absolute top-5 left-5"
      />

      <div className="grid w-full max-w-3xl grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8">
        {activeFriends.map((friend) => {
          const isOnCooldown = isFriendOnCooldown(friend.id);

          return (
            <button
              key={friend.id}
              disabled={isOnCooldown}
              aria-label={
                isOnCooldown
                  ? `${friend.name}, already played`
                  : `Play with ${friend.name}`
              }
              onClick={() => {
                if (!document.fullscreenElement) {
                  void document.documentElement.requestFullscreen?.();
                }
                navigate(`/play/${friend.id}`);
              }}
              className="focus-ring flex flex-col items-center gap-3 rounded-3xl transition-all duration-300 ease-out select-none hover:-translate-y-2 hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:saturate-50 disabled:hover:translate-y-0 disabled:hover:scale-100 disabled:active:scale-100"
            >
              <div className="hover:border-primary relative aspect-square w-full overflow-hidden rounded-3xl border-4 border-transparent shadow-lg transition-colors">
                {friend.image ? (
                  <Image
                    src={friend.image}
                    alt=""
                    fill
                    className="object-cover"
                    draggable={false}
                    unoptimized
                  />
                ) : (
                  <Mascot
                    variant="sign"
                    size="h-full w-full"
                    className="bg-muted p-4"
                  />
                )}
                {isOnCooldown && (
                  <span
                    aria-hidden="true"
                    className="bg-mint text-ink shadow-soft absolute top-3 right-3 flex h-12 w-12 items-center justify-center rounded-full"
                  >
                    <Check className="h-7 w-7" strokeWidth={4} />
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </main>
  );
}
