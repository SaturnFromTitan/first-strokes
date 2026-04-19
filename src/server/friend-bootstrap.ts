import { asc, eq } from 'drizzle-orm';

import { db } from '~/server/db';
import { friends } from '~/server/db/schema';

/**
 * Fetches the user's friends ordered by their position.
 * Returns an empty array for new users who haven't configured any friends yet.
 */
export async function listUserFriends(userId: string) {
  return db.query.friends.findMany({
    where: eq(friends.userId, userId),
    orderBy: asc(friends.order),
  });
}
