"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { useAuth } from "~/lib/auth-context";
import { getFriendsAction } from "~/server/actions/friend";

export interface Friend {
  id: number;
  name: string;
  image: string | null;
  isActive: boolean;
  order: number;
}

interface FriendContextType {
  friends: Friend[];
  isLoading: boolean;
  refreshFriends: () => Promise<void>;
}

const FriendContext = createContext<FriendContextType | undefined>(undefined);

export function FriendProvider({ children }: { children: ReactNode }) {
  const { user, isLoading: authLoading } = useAuth();
  const [friends, setFriends] = useState<Friend[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadFriends = async () => {
    if (!user) {
      setFriends([]);
      return;
    }

    try {
      const fetched = await getFriendsAction();
      setFriends(fetched);
    } catch {
      setFriends([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setFriends([]);
      setIsLoading(false);
      return;
    }

    void loadFriends();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, authLoading]);

  // Preload friend images for faster navigation.
  useEffect(() => {
    if (friends.length === 0) return;

    for (const friend of friends) {
      if (friend.image) {
        const img = new window.Image();
        img.src = friend.image;
      }
    }
  }, [friends]);

  const refreshFriends = async () => {
    await loadFriends();
  };

  return (
    <FriendContext.Provider
      value={{
        friends,
        isLoading,
        refreshFriends,
      }}
    >
      {children}
    </FriendContext.Provider>
  );
}

export function useFriends() {
  const context = useContext(FriendContext);
  if (!context) {
    throw new Error("useFriends must be used within FriendProvider");
  }
  return context;
}
