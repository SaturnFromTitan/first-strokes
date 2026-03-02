"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  signIn as nextAuthSignIn,
  signOut as nextAuthSignOut,
  useSession,
} from "next-auth/react";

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
  isLocalhost: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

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
  const [devUser, setDevUser] = useState<User | null>(null);
  const [devLoading, setDevLoading] = useState(true);

  const isLocalhost =
    typeof window !== "undefined" && window.location.hostname === "localhost";

  useEffect(() => {
    if (!isLocalhost) return;
    let cancelled = false;
    setDevLoading(true);
    fetch("/api/auth/me", { credentials: "include" })
      .then((res) => res.json())
      .then(
        (data: {
          user: {
            id: string;
            name?: string;
            email?: string;
            image?: string | null;
          } | null;
        }) => {
          if (!cancelled)
            setDevUser(
              data.user
                ? {
                    id: data.user.id,
                    name: data.user.name ?? "Player",
                    email: data.user.email ?? "",
                    avatar: data.user.image ?? "",
                  }
                : null,
            );
        },
      )
      .catch(() => {
        if (!cancelled) setDevUser(null);
      })
      .finally(() => {
        if (!cancelled) setDevLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isLocalhost]);

  const user: User | null = isLocalhost
    ? devUser
    : session?.user
      ? sessionToUser(session)
      : null;

  const isLoading = isLocalhost ? devLoading : status === "loading";

  const signInWithGoogle = useCallback(() => {
    if (isLocalhost) {
      window.location.href = "/home";
      return;
    }
    void nextAuthSignIn("google", { callbackUrl: "/home" });
  }, [isLocalhost]);

  const signOut = useCallback(() => {
    if (isLocalhost) {
      window.location.href = "/";
      return;
    }
    void nextAuthSignOut({ callbackUrl: "/" });
  }, [isLocalhost]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        signInWithGoogle,
        signOut,
        isLocalhost: isLocalhost ?? false,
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
