"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { useAuth } from "~/lib/auth-context";
import {
  getAvatarsAction,
  saveAvatarsAction,
  setAvatarImageAction,
} from "~/server/actions/avatar";

export interface Avatar {
  id: number;
  name: string;
  image: string;
}

interface AvatarContextType {
  avatars: Avatar[];
  isLoading: boolean;
  updateAvatar: (id: number, name: string, image: string) => void;
  setAvatarImage: (id: number, imageUrl: string) => Promise<void>;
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
        setAvatars(fetchedAvatars);
      } catch {
        setAvatars([]);
      } finally {
        setIsLoading(false);
      }
    };

    void loadAvatars();
  }, [user, authLoading]);

  const updateAvatar = (id: number, name: string, image: string) => {
    setAvatars((prev) =>
      prev.map((avatar) =>
        avatar.id === id ? { ...avatar, name, image } : avatar,
      ),
    );
  };

  const setAvatarImage = async (id: number, imageUrl: string) => {
    await setAvatarImageAction(id, imageUrl);
  };

  const saveAvatars = async () => {
    await saveAvatarsAction(
      avatars.map((avatar, index) => ({
        id: avatar.id,
        name: avatar.name,
        image: avatar.image,
        order: index,
      })),
    );
  };

  return (
    <AvatarContext.Provider
      value={{ avatars, isLoading, updateAvatar, setAvatarImage, saveAvatars }}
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
