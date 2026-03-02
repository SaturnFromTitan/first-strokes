"use client";

import type { ReactNode } from "react";
import { SessionProvider } from "next-auth/react";

import { AuthProvider } from "~/lib/auth-context";
import { AvatarProvider } from "~/lib/avatar-context";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <AuthProvider>
        <AvatarProvider>{children}</AvatarProvider>
      </AuthProvider>
    </SessionProvider>
  );
}
