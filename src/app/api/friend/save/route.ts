import { del, put } from '@vercel/blob';
import { and, eq, inArray } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { isAuthDisabled } from '~/lib/dev-mode';
import { sanitizeFriendName } from '~/lib/friend-name';
import {
  ALLOWED_CONTENT_TYPES,
  MAX_FILE_SIZE_BYTES,
} from '~/lib/upload-constants';
import { getAuthSession } from '~/server/auth-session';
import { db } from '~/server/db';
import { friends } from '~/server/db/schema';
import {
  PROCESSED_FRIEND_IMAGE_CONTENT_TYPE,
  processFriendImage,
} from '~/server/image-processing';

export const maxDuration = 30;

const friendPayloadSchema = z.object({
  id: z.number().int().positive().optional(),
  tempId: z.string().optional(),
  name: z.string(),
  isActive: z.boolean(),
  order: z.number().int().nonnegative(),
  imageAction: z.enum(['keep', 'delete', 'upload']),
});

const friendPayloadsSchema = z.array(friendPayloadSchema);
const deletionsSchema = z.array(z.number().int().positive());

type FriendPayload = z.infer<typeof friendPayloadSchema>;

export async function POST(request: Request): Promise<NextResponse> {
  const session = await getAuthSession();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
  }

  let payloads: FriendPayload[];
  let deletions: number[];
  try {
    const rawFriends: unknown = JSON.parse(
      (formData.get('friends') as string) || '[]',
    );
    const rawDeletions: unknown = JSON.parse(
      (formData.get('deletions') as string) || '[]',
    );
    payloads = friendPayloadsSchema.parse(rawFriends);
    deletions = deletionsSchema.parse(rawDeletions);
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? 'Invalid friends or deletions payload'
        : 'Invalid JSON in friends or deletions';
    return NextResponse.json({ error: message }, { status: 400 });
  }

  // Validate non-empty names.
  for (const friend of payloads) {
    const sanitized = sanitizeFriendName(friend.name);
    if (!sanitized) {
      return NextResponse.json(
        { error: 'All friends must have a name' },
        { status: 400 },
      );
    }
    friend.name = sanitized;
  }

  // Validate image files.
  for (const friend of payloads) {
    if (friend.imageAction !== 'upload') continue;
    const key = friend.id ? `image_${friend.id}` : `image_${friend.tempId}`;
    const file = formData.get(key);
    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json(
        { error: `Missing image file for ${key}` },
        { status: 400 },
      );
    }
    if (!ALLOWED_CONTENT_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: 'Unsupported file type' },
        { status: 400 },
      );
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: 'Image must be smaller than 4MB' },
        { status: 400 },
      );
    }
  }

  // Compute active count to enforce max 6.
  // We need the full current state to know how many existing active friends
  // are NOT being touched by this request.
  const existingFriends = await db.query.friends.findMany({
    where: eq(friends.userId, userId),
  });

  const updatedIds = new Set(payloads.filter((f) => f.id).map((f) => f.id!));
  const deletedIds = new Set(deletions);

  const untouchedActiveCount = existingFriends.filter(
    (f) => f.isActive && !updatedIds.has(f.id) && !deletedIds.has(f.id),
  ).length;
  const payloadActiveCount = payloads.filter((f) => f.isActive).length;

  if (untouchedActiveCount + payloadActiveCount > 6) {
    return NextResponse.json(
      { error: 'Maximum 6 active friends allowed' },
      { status: 400 },
    );
  }

  // Delete friends.
  if (deletions.length > 0) {
    // Clean up blob storage for deleted friends.
    const toDelete = existingFriends.filter(
      (f) => deletedIds.has(f.id) && f.imageUrl,
    );
    for (const friend of toDelete) {
      if (
        friend.imageUrl &&
        friend.imageUrl.startsWith('https://') &&
        !isAuthDisabled()
      ) {
        try {
          await del(friend.imageUrl);
        } catch (error) {
          console.error(`Failed to delete blob for friend ${friend.id}`, error);
        }
      }
    }

    await db
      .delete(friends)
      .where(and(eq(friends.userId, userId), inArray(friends.id, deletions)));
  }

  // Process updates and creates.
  try {
    for (const friend of payloads) {
      let friendId: number;

      if (friend.id) {
        // Update existing friend.
        const [existing] = await db
          .select({ id: friends.id })
          .from(friends)
          .where(and(eq(friends.id, friend.id), eq(friends.userId, userId)))
          .limit(1);
        if (!existing) continue;
        friendId = friend.id;

        await db
          .update(friends)
          .set({
            name: friend.name,
            isActive: friend.isActive,
            order: friend.order,
          })
          .where(and(eq(friends.id, friendId), eq(friends.userId, userId)));
      } else {
        // Create new friend.
        const [inserted] = await db
          .insert(friends)
          .values({
            userId,
            name: friend.name,
            order: friend.order,
            isActive: friend.isActive,
          })
          .returning({ id: friends.id });
        if (!inserted) continue;
        friendId = inserted.id;
      }

      // Handle image actions.
      if (friend.imageAction === 'upload') {
        const key = friend.id ? `image_${friend.id}` : `image_${friend.tempId}`;
        const file = formData.get(key) as File;
        const inputBuffer = Buffer.from(await file.arrayBuffer());
        const processed = await processFriendImage(inputBuffer);

        let imageUrl: string;
        if (isAuthDisabled()) {
          const base64 = processed.toString('base64');
          imageUrl = `data:${PROCESSED_FRIEND_IMAGE_CONTENT_TYPE};base64,${base64}`;
        } else {
          const pathname = `${userId}/${friendId}.webp`;
          const blob = await put(pathname, processed, {
            access: 'private',
            contentType: PROCESSED_FRIEND_IMAGE_CONTENT_TYPE,
            addRandomSuffix: false,
            allowOverwrite: true,
          });
          imageUrl = blob.url;
        }

        await db
          .update(friends)
          .set({ imageUrl })
          .where(and(eq(friends.id, friendId), eq(friends.userId, userId)));
      } else if (friend.imageAction === 'delete') {
        // Delete image but keep the friend.
        const existing = existingFriends.find((f) => f.id === friend.id);
        if (
          existing?.imageUrl &&
          existing.imageUrl.startsWith('https://') &&
          !isAuthDisabled()
        ) {
          try {
            await del(existing.imageUrl);
          } catch (error) {
            console.error(
              `Failed to delete blob for friend ${friend.id}`,
              error,
            );
          }
        }
        await db
          .update(friends)
          .set({ imageUrl: null })
          .where(and(eq(friends.id, friendId), eq(friends.userId, userId)));
      }
    }
  } catch (error) {
    console.error('Friend save failed', error);
    const message = error instanceof Error ? error.message : 'Save failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }

  // Return full updated list.
  const updatedFriends = await db.query.friends.findMany({
    where: eq(friends.userId, userId),
    orderBy: friends.order,
  });

  return NextResponse.json({
    friends: updatedFriends.map((f) => ({
      id: f.id,
      name: f.name,
      image: f.imageUrl
        ? f.imageUrl.startsWith('/')
          ? f.imageUrl
          : `/api/friend/image/${f.id}?v=${f.updatedAt.getTime()}`
        : null,
      isActive: f.isActive,
      order: f.order,
    })),
  });
}
