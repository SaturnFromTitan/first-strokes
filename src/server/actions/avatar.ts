'use server';

import { and, asc, eq } from 'drizzle-orm';

import { sanitizeAvatarName } from '~/lib/avatar-name';
import { DEFAULT_AVATAR_TEMPLATES } from '~/lib/default-avatars';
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
  image: string;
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

  let userAvatars = await db.query.avatars.findMany({
    where: eq(avatars.userId, userId),
    orderBy: asc(avatars.order),
  });

  if (userAvatars.length === 0) {
    const insertedAvatars = await db
      .insert(avatars)
      .values(
        DEFAULT_AVATAR_TEMPLATES.map((avatar, index) => ({
          userId,
          name: avatar.name,
          imageUrl: avatar.imageUrl,
          order: index,
        })),
      )
      .returning();

    userAvatars = insertedAvatars.sort((a, b) => a.order - b.order);
  }

  return userAvatars.map((avatar) => ({
    id: avatar.id,
    name: avatar.name,
    image: `/api/avatar/image/${avatar.id}`,
  }));
}

export async function saveAvatarsAction(avatarUpdates: AvatarUpdateInput[]) {
  const userId = await requireUserId();

  await db.transaction(async (tx) => {
    for (const avatar of avatarUpdates) {
      await tx
        .update(avatars)
        .set({
          name: sanitizeAvatarName(avatar.name),
          imageUrl: avatar.image,
          order: avatar.order,
        })
        .where(and(eq(avatars.id, avatar.id), eq(avatars.userId, userId)));
    }
  });
}

export async function saveAvatarImageAction(
  avatarId: number,
  imageUrl: string,
) {
  const userId = await requireUserId();

  await db
    .update(avatars)
    .set({ imageUrl })
    .where(and(eq(avatars.id, avatarId), eq(avatars.userId, userId)));
}
