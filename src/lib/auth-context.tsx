"use client";

import { createContext, useCallback, useContext, type ReactNode } from "react";
import {
  signIn as nextAuthSignIn,
  signOut as nextAuthSignOut,
  useSession,
} from "next-auth/react";

import { DEV_USER_ID } from "~/lib/constants";
import { isAuthDisabled } from "~/lib/dev-mode";
import { usePending } from "~/lib/pending-context";

interface User {
  id: string;
  name: string;
  email: string;
  image: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signInWithGoogle: () => void;
  signOut: () => void;
  isAuthDisabled: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEV_USER: User = {
  id: DEV_USER_ID,
  name: "Dev User",
  email: "dev@localhost",
  image: "",
};

function sessionToUser(session: {
  user: {
    id: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}): User {
  return {
    id: session.user.id,
    name: session.user.name ?? "Player",
    email: session.user.email ?? "",
    image: session.user.image ?? "",
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession();
  const { runRedirect } = usePending();
  const isDevMode = isAuthDisabled();

  const user: User | null = isDevMode
    ? DEV_USER
    : session?.user
      ? sessionToUser(session)
      : null;

  const isLoading = isDevMode ? false : status === "loading";

  const signInWithGoogle = useCallback(() => {
    runRedirect(() => {
      if (isDevMode) {
        window.location.href = "/home";
        return;
      }
      void nextAuthSignIn("google", { callbackUrl: "/home" });
    });
  }, [isDevMode, runRedirect]);

  const signOut = useCallback(() => {
    runRedirect(() => {
      if (isDevMode) {
        window.location.href = "/";
        return;
      }
      void nextAuthSignOut({ callbackUrl: "/" });
    });
  }, [isDevMode, runRedirect]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        signInWithGoogle,
        signOut,
        isAuthDisabled: isDevMode,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
