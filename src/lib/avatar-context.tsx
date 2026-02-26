"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export interface Avatar {
  id: number;
  name: string;
  image: string;
}

const DEFAULT_AVATARS: Avatar[] = [
  { id: 1, name: "avatar1", image: "/assets/images/avatars/avatar1.jpg" },
  { id: 2, name: "avatar2", image: "/assets/images/avatars/avatar2.jpg" },
  { id: 3, name: "avatar3", image: "/assets/images/avatars/avatar3.jpg" },
  { id: 4, name: "avatar4", image: "/assets/images/avatars/avatar4.jpg" },
  { id: 5, name: "avatar5", image: "/assets/images/avatars/avatar5.jpg" },
  { id: 6, name: "avatar6", image: "/assets/images/avatars/avatar6.jpg" },
];

interface AvatarContextType {
  avatars: Avatar[];
  updateAvatar: (id: number, name: string, image: string) => void;
  saveAvatars: () => void;
}

const AvatarContext = createContext<AvatarContextType | undefined>(undefined);

export function AvatarProvider({ children }: { children: ReactNode }) {
  const [avatars, setAvatars] = useState<Avatar[]>(DEFAULT_AVATARS);

  useEffect(() => {
    const stored = localStorage.getItem("first-strokes-avatars");
    if (stored) {
      setAvatars(JSON.parse(stored) as Avatar[]);
    }
  }, []);

  const updateAvatar = (id: number, name: string, image: string) => {
    setAvatars((prev) =>
      prev.map((avatar) =>
        avatar.id === id ? { ...avatar, name, image } : avatar,
      ),
    );
  };

  const saveAvatars = () => {
    localStorage.setItem("first-strokes-avatars", JSON.stringify(avatars));
  };

  return (
    <AvatarContext.Provider value={{ avatars, updateAvatar, saveAvatars }}>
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
