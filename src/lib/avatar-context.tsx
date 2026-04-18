"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { useAuth } from "~/lib/auth-context";
import { getAvatarsAction } from "~/server/actions/avatar";

export interface Avatar {
  id: number;
  name: string;
  image: string | null;
  isActive: boolean;
  order: number;
}

interface AvatarContextType {
  avatars: Avatar[];
  isLoading: boolean;
  refreshAvatars: () => Promise<void>;
}

const AvatarContext = createContext<AvatarContextType | undefined>(undefined);

export function AvatarProvider({ children }: { children: ReactNode }) {
  const { user, isLoading: authLoading } = useAuth();
  const [avatars, setAvatars] = useState<Avatar[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadAvatars = async () => {
    if (!user) {
      setAvatars([]);
      return;
    }

    try {
      const fetched = await getAvatarsAction();
      setAvatars(fetched);
    } catch {
      setAvatars([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setAvatars([]);
      setIsLoading(false);
      return;
    }

    void loadAvatars();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, authLoading]);

  // Preload avatar images for faster navigation.
  useEffect(() => {
    if (avatars.length === 0) return;

    for (const avatar of avatars) {
      if (avatar.image) {
        const img = new window.Image();
        img.src = avatar.image;
      }
    }
  }, [avatars]);

  const refreshAvatars = async () => {
    await loadAvatars();
  };

  return (
    <AvatarContext.Provider
      value={{
        avatars,
        isLoading,
        refreshAvatars,
      }}
    >
      {children}
    </AvatarContext.Provider>
  );
}

export function useAvatars() {
  const context = useContext(AvatarContext);
  if (!context) {
    throw new Error("useAvatars must be used within AvatarProvider");
  }
  return context;
}
