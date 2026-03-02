"use client";

import { createContext, useCallback, useContext, type ReactNode } from "react";
import {
  signIn as nextAuthSignIn,
  signOut as nextAuthSignOut,
  useSession,
} from "next-auth/react";

import { DEV_USER_ID } from "~/lib/constants";
import { isDevMode } from "~/lib/dev-mode";

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signInWithGoogle: () => void;
  signOut: () => void;
  isDevMode: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEV_USER: User = {
  id: DEV_USER_ID,
  name: "Dev User",
  email: "dev@localhost",
  avatar: "",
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
    avatar: session.user.image ?? "",
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession();
  const devMode = isDevMode();

  const user: User | null = devMode
    ? DEV_USER
    : session?.user
      ? sessionToUser(session)
      : null;

  const isLoading = devMode ? false : status === "loading";

  const signInWithGoogle = useCallback(() => {
    if (devMode) {
      window.location.href = "/home";
      return;
    }
    void nextAuthSignIn("google", { callbackUrl: "/home" });
  }, [devMode]);

  const signOut = useCallback(() => {
    if (devMode) {
      window.location.href = "/";
      return;
    }
    void nextAuthSignOut({ callbackUrl: "/" });
  }, [devMode]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        signInWithGoogle,
        signOut,
        isDevMode: devMode,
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
