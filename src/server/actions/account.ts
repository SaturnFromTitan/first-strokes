'use server';

import { del, list } from '@vercel/blob';
import { eq } from 'drizzle-orm';

import { env } from '~/env';
import { getAuthSession } from '~/server/auth-session';
import { db } from '~/server/db';
import { users } from '~/server/db/schema';
import { isLocalhostFromHeaders } from '~/server/localhost';

const BATCH_SIZE = 100;

export async function deleteAccountAction(): Promise<{ error?: string }> {
  const session = await getAuthSession();
  const userId = session?.user?.id;

  if (!userId) {
    return { error: 'Unauthorized' };
  }

  const isLocalhost = await isLocalhostFromHeaders();
  const blobToken = env.BLOB_READ_WRITE_TOKEN;

  if (!isLocalhost && blobToken && blobToken !== 'dummy') {
    try {
      let cursor: string | undefined;
      do {
        const listResult = await list({
          prefix: `${userId}/`,
          limit: BATCH_SIZE,
          cursor,
        });
        if (listResult.blobs.length > 0) {
          const urls = listResult.blobs.map((b) => b.url);
          await del(urls);
        }
        cursor = listResult.cursor;
      } while (cursor);
    } catch (e) {
      console.error('Blob cleanup on account delete:', e);
      return { error: 'Failed to delete stored files' };
    }
  }

  await db.delete(users).where(eq(users.id, userId));
  return {};
}
