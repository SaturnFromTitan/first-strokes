'use server';

import { listUserFriends } from '~/server/friend-bootstrap';
import { getAuthSession } from '~/server/auth-session';

export interface FriendItem {
  id: number;
  name: string;
  image: string | null;
  isActive: boolean;
  order: number;
}

async function requireUserId() {
  const session = await getAuthSession();
  const userId = session?.user?.id;

  if (!userId) {
    throw new Error('Unauthorized');
  }

  return userId;
}

export async function getFriendsAction(): Promise<FriendItem[]> {
  const userId = await requireUserId();
  const userFriends = await listUserFriends(userId);

  return userFriends.map((friend) => ({
    id: friend.id,
    name: friend.name,
    image: friend.imageUrl
      ? friend.imageUrl.startsWith('/')
        ? friend.imageUrl
        : `/api/friend/image/${friend.id}?v=${friend.updatedAt.getTime()}`
      : null,
    isActive: friend.isActive,
    order: friend.order,
  }));
}
