'use server';

import { listUserAvatars } from '~/server/avatar-bootstrap';
import { getAuthSession } from '~/server/auth-session';

export interface AvatarItem {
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

export async function getAvatarsAction(): Promise<AvatarItem[]> {
  const userId = await requireUserId();
  const userAvatars = await listUserAvatars(userId);

  return userAvatars.map((avatar) => ({
    id: avatar.id,
    name: avatar.name,
    image: avatar.imageUrl
      ? avatar.imageUrl.startsWith('/')
        ? avatar.imageUrl
        : `/api/avatar/image/${avatar.id}?v=${avatar.updatedAt.getTime()}`
      : null,
    isActive: avatar.isActive,
    order: avatar.order,
  }));
}
