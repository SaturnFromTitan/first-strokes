"use client";

import {
  useCallback,
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { useAuth } from "~/lib/auth-context";
import { getFriendsAction } from "~/server/actions/friend";

const PLAY_COOLDOWN_MS = 60 * 60 * 1000;
const PLAY_HISTORY_STORAGE_PREFIX = "first-strokes:played-friends";

type PlayedAtByFriendId = Record<string, number>;

function storageKeyForUser(userId: string) {
  return `${PLAY_HISTORY_STORAGE_PREFIX}:${userId}`;
}

function prunePlayHistory(
  value: unknown,
  now = Date.now(),
): PlayedAtByFriendId {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};

  return Object.fromEntries(
    Object.entries(value).filter(([, playedAt]) => {
      return (
        typeof playedAt === "number" &&
        Number.isFinite(playedAt) &&
        playedAt > 0 &&
        playedAt <= now &&
        playedAt + PLAY_COOLDOWN_MS > now
      );
    }),
  );
}

function readPlayHistory(storageKey: string): PlayedAtByFriendId {
  try {
    const stored = window.localStorage.getItem(storageKey);
    return stored ? prunePlayHistory(JSON.parse(stored) as unknown) : {};
  } catch {
    return {};
  }
}

function writePlayHistory(storageKey: string, history: PlayedAtByFriendId) {
  try {
    if (Object.keys(history).length === 0) {
      window.localStorage.removeItem(storageKey);
    } else {
      window.localStorage.setItem(storageKey, JSON.stringify(history));
    }
  } catch {
    // Browser storage can be unavailable; in-memory cooldowns still work.
  }
}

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
  isPlayHistoryReady: boolean;
  refreshFriends: () => Promise<void>;
  isFriendOnCooldown: (friendId: number) => boolean;
  markFriendPlayed: (friendId: number) => void;
  resetPlayedFriends: () => void;
}

const FriendContext = createContext<FriendContextType | undefined>(undefined);

export function FriendProvider({ children }: { children: ReactNode }) {
  const { user, isLoading: authLoading } = useAuth();
  const [friends, setFriends] = useState<Friend[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [playedAtByFriendId, setPlayedAtByFriendId] =
    useState<PlayedAtByFriendId>({});
  const [isPlayHistoryReady, setIsPlayHistoryReady] = useState(false);

  const playHistoryStorageKey = user ? storageKeyForUser(user.id) : null;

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

  useEffect(() => {
    setPlayedAtByFriendId({});

    if (!playHistoryStorageKey) {
      setIsPlayHistoryReady(true);
      return;
    }

    setIsPlayHistoryReady(false);
    const history = readPlayHistory(playHistoryStorageKey);
    setPlayedAtByFriendId(history);
    writePlayHistory(playHistoryStorageKey, history);
    setIsPlayHistoryReady(true);
  }, [playHistoryStorageKey]);

  useEffect(() => {
    if (!playHistoryStorageKey) return;

    const onStorage = (event: StorageEvent) => {
      if (event.key !== playHistoryStorageKey) return;
      setPlayedAtByFriendId(readPlayHistory(playHistoryStorageKey));
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [playHistoryStorageKey]);

  useEffect(() => {
    if (!playHistoryStorageKey || !isPlayHistoryReady) return;

    const expirations = Object.values(playedAtByFriendId).map(
      (playedAt) => playedAt + PLAY_COOLDOWN_MS,
    );
    if (expirations.length === 0) return;

    const delay = Math.max(0, Math.min(...expirations) - Date.now());
    const timeout = window.setTimeout(() => {
      setPlayedAtByFriendId((current) => {
        const next = prunePlayHistory(current);
        writePlayHistory(playHistoryStorageKey, next);
        return next;
      });
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [isPlayHistoryReady, playHistoryStorageKey, playedAtByFriendId]);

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

  const isFriendOnCooldown = useCallback(
    (friendId: number) => {
      const playedAt = playedAtByFriendId[String(friendId)];
      if (playedAt === undefined) return false;
      const now = Date.now();
      return playedAt <= now && playedAt + PLAY_COOLDOWN_MS > now;
    },
    [playedAtByFriendId],
  );

  const markFriendPlayed = useCallback(
    (friendId: number) => {
      if (!playHistoryStorageKey) return;
      setPlayedAtByFriendId((current) => {
        const next = { ...prunePlayHistory(current), [friendId]: Date.now() };
        writePlayHistory(playHistoryStorageKey, next);
        return next;
      });
    },
    [playHistoryStorageKey],
  );

  const resetPlayedFriends = useCallback(() => {
    setPlayedAtByFriendId({});
    if (playHistoryStorageKey) {
      writePlayHistory(playHistoryStorageKey, {});
    }
  }, [playHistoryStorageKey]);

  return (
    <FriendContext.Provider
      value={{
        friends,
        isLoading,
        isPlayHistoryReady,
        refreshFriends,
        isFriendOnCooldown,
        markFriendPlayed,
        resetPlayedFriends,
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
