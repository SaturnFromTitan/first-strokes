'use server';

import { and, eq } from 'drizzle-orm';

import { sanitizeAvatarName } from '~/lib/avatar-name';
import { ensureUserAvatars } from '~/server/avatar-bootstrap';
import { getAuthSession } from '~/server/auth-session';
import { db } from '~/server/db';
import { avatars } from '~/server/db/schema';

export interface AvatarItem {
  id: number;
  name: string;
  image: string;
}

interface AvatarUpdateInput {
  id: number;
  name: string;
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
  const userAvatars = await ensureUserAvatars(userId);

  return userAvatars.map((avatar) => ({
    id: avatar.id,
    name: avatar.name,
    // Static public assets are served directly; blobs and data URLs go through
    // the auth-gated proxy. The updatedAt timestamp busts the cache when a new
    // image is uploaded.
    image: avatar.imageUrl.startsWith('/')
      ? avatar.imageUrl
      : `/api/avatar/image/${avatar.id}?v=${avatar.updatedAt.getTime()}`,
  }));
}

export async function saveAvatarsAction(avatarUpdates: AvatarUpdateInput[]) {
  const userId = await requireUserId();

  await db.transaction(async (tx) => {
    for (const avatar of avatarUpdates) {
      const sanitizedName = sanitizeAvatarName(avatar.name);
      const nameUpdate = sanitizedName ? { name: sanitizedName } : {};

      await tx
        .update(avatars)
        .set({
          ...nameUpdate,
        })
        .where(and(eq(avatars.id, avatar.id), eq(avatars.userId, userId)));
    }
  });
}
