import { asc, eq } from 'drizzle-orm';

import { db } from '~/server/db';
import { avatars } from '~/server/db/schema';

interface DefaultAvatarTemplate {
  name: string;
  imageUrl: string;
}

const DEFAULT_AVATAR_TEMPLATES: DefaultAvatarTemplate[] = [
  { name: 'avatar1', imageUrl: '/assets/images/avatars/avatar1.jpg' },
  { name: 'avatar2', imageUrl: '/assets/images/avatars/avatar2.jpg' },
  { name: 'avatar3', imageUrl: '/assets/images/avatars/avatar3.jpg' },
  { name: 'avatar4', imageUrl: '/assets/images/avatars/avatar4.jpg' },
  { name: 'avatar5', imageUrl: '/assets/images/avatars/avatar5.jpg' },
  { name: 'avatar6', imageUrl: '/assets/images/avatars/avatar6.jpg' },
];

/**
 * Ensures a user has the initial avatar set persisted in the database.
 * This runs once for new users and keeps runtime handlers DB-only.
 */
export async function ensureUserAvatars(userId: string) {
  const userAvatars = await db.query.avatars.findMany({
    where: eq(avatars.userId, userId),
    orderBy: asc(avatars.order),
  });

  if (userAvatars.length > 0) {
    return userAvatars;
  }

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

  return insertedAvatars.sort((a, b) => a.order - b.order);
}
