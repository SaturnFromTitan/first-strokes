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
import {
  getAvatarsAction,
  saveAvatarsAction,
  saveAvatarImageAction,
} from "~/server/actions/avatar";

export interface Avatar {
  id: number;
  name: string;
  image: string;
}

interface AvatarContextType {
  avatars: Avatar[];
  isLoading: boolean;
  updateAvatarState: (id: number, name: string, image: string) => void;
  saveAvatarImage: (id: number, imageUrl: string) => Promise<void>;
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

  const updateAvatarState = (id: number, name: string, image: string) => {
    const sanitized = sanitizeAvatarName(name);
    setAvatars((prev) =>
      prev.map((avatar) =>
        avatar.id === id ? { ...avatar, name: sanitized, image } : avatar,
      ),
    );
  };

  const saveAvatarImage = async (id: number, imageUrl: string) => {
    await saveAvatarImageAction(id, imageUrl);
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
      value={{
        avatars,
        isLoading,
        updateAvatarState,
        saveAvatarImage,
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
