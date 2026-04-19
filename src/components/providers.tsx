"use client";

import type { ReactNode } from "react";
import type { Session } from "next-auth";
import { SessionProvider } from "next-auth/react";

import { AuthProvider } from "~/lib/auth-context";
import { FriendProvider } from "~/lib/friend-context";

export function Providers({
  children,
  session,
}: {
  children: ReactNode;
  session: Session | null;
}) {
  return (
    <SessionProvider session={session}>
      <AuthProvider>
        <FriendProvider>{children}</FriendProvider>
      </AuthProvider>
    </SessionProvider>
  );
}
