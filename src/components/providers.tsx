"use client";

import type { ReactNode } from "react";
import type { Session } from "next-auth";
import { SessionProvider } from "next-auth/react";
import { useEffect } from "react";

import { GlobalLoadingOverlay } from "~/components/global-loading-overlay";
import { AuthProvider } from "~/lib/auth-context";
import { FriendProvider } from "~/lib/friend-context";
import { PendingProvider } from "~/lib/pending-context";
import { initSound, unlockAudio } from "~/lib/sound";

function AudioBootstrap() {
  useEffect(() => {
    initSound();
    const onInteract = () => unlockAudio();
    window.addEventListener("pointerdown", onInteract, { once: true });
    window.addEventListener("keydown", onInteract, { once: true });
    window.addEventListener("touchstart", onInteract, { once: true });
    return () => {
      window.removeEventListener("pointerdown", onInteract);
      window.removeEventListener("keydown", onInteract);
      window.removeEventListener("touchstart", onInteract);
    };
  }, []);
  return null;
}

export function Providers({
  children,
  session,
}: {
  children: ReactNode;
  session: Session | null;
}) {
  return (
    <SessionProvider session={session}>
      <PendingProvider>
        <AuthProvider>
          <FriendProvider>
            <AudioBootstrap />
            {children}
            <GlobalLoadingOverlay />
          </FriendProvider>
        </AuthProvider>
      </PendingProvider>
    </SessionProvider>
  );
}
