"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { sanitizeAvatarName } from "~/lib/avatar-name";
import { useAuth } from "~/lib/auth-context";
import { getAvatarsAction, saveAvatarsAction } from "~/server/actions/avatar";

export interface Avatar {
  id: number;
  name: string;
  image: string;
}

interface AvatarContextType {
  avatars: Avatar[];
  isLoading: boolean;
  updateAvatarState: (id: number, name: string, image: string) => void;
  saveAvatars: () => Promise<void>;
}

const AvatarContext = createContext<AvatarContextType | undefined>(undefined);

export function AvatarProvider({ children }: { children: ReactNode }) {
  const { user, isLoading: authLoading } = useAuth();
  const [avatars, setAvatars] = useState<Avatar[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadAvatars = async () => {
      if (authLoading || !user) {
        setAvatars([]);
        setIsLoading(authLoading);
        return;
      }

      try {
        const fetchedAvatars = await getAvatarsAction();
        setAvatars(
          fetchedAvatars.map((a) => ({
            ...a,
            name: sanitizeAvatarName(a.name),
          })),
        );
      } catch {
        setAvatars([]);
      } finally {
        setIsLoading(false);
      }
    };

    void loadAvatars();
  }, [user, authLoading]);

  // Preload all avatar and reward images as soon as the user is authenticated
  // and avatars are fetched. This populates the browser cache before the user
  // navigates to /play, /configure, or completes a game.
  useEffect(() => {
    if (avatars.length === 0) return;

    for (const avatar of avatars) {
      const img = new window.Image();
      img.src = avatar.image;
    }

    const REWARD_COUNT = 6;
    for (let i = 0; i < REWARD_COUNT; i++) {
      const img = new window.Image();
      img.src = `/assets/images/rewards/${i}.webp`;
    }
  }, [avatars]);

  const updateAvatarState = (id: number, name: string, image: string) => {
    const sanitized = sanitizeAvatarName(name);
    setAvatars((prev) =>
      prev.map((avatar) =>
        avatar.id === id ? { ...avatar, name: sanitized, image } : avatar,
      ),
    );
  };

  const saveAvatars = async () => {
    await saveAvatarsAction(
      avatars.map((avatar) => ({
        id: avatar.id,
        name: avatar.name,
      })),
    );
  };

  return (
    <AvatarContext.Provider
      value={{
        avatars,
        isLoading,
        updateAvatarState,
        saveAvatars,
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
