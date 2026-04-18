import { asc, eq } from 'drizzle-orm';

import { db } from '~/server/db';
import { avatars } from '~/server/db/schema';

/**
 * Fetches the user's avatars ordered by their position.
 * Returns an empty array for new users who haven't configured any friends yet.
 */
export async function listUserAvatars(userId: string) {
  return db.query.avatars.findMany({
    where: eq(avatars.userId, userId),
    orderBy: asc(avatars.order),
  });
}
