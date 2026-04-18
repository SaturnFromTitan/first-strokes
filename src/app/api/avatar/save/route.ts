import { del, put } from '@vercel/blob';
import { and, eq, inArray } from 'drizzle-orm';
import { NextResponse } from 'next/server';

import { isAuthDisabled } from '~/lib/dev-mode';
import { sanitizeAvatarName } from '~/lib/avatar-name';
import {
  ALLOWED_CONTENT_TYPES,
  MAX_FILE_SIZE_BYTES,
} from '~/lib/upload-constants';
import { getAuthSession } from '~/server/auth-session';
import { db } from '~/server/db';
import { avatars } from '~/server/db/schema';
import {
  PROCESSED_AVATAR_CONTENT_TYPE,
  processAvatarImage,
} from '~/server/image-processing';

export const maxDuration = 30;

interface FriendPayload {
  id?: number;
  tempId?: string;
  name: string;
  isActive: boolean;
  order: number;
  imageAction: 'keep' | 'delete' | 'upload';
}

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

  let friends: FriendPayload[];
  let deletions: number[];
  try {
    friends = JSON.parse(
      (formData.get('friends') as string) || '[]',
    ) as FriendPayload[];
    deletions = JSON.parse(
      (formData.get('deletions') as string) || '[]',
    ) as number[];
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON in friends or deletions' },
      { status: 400 },
    );
  }

  // Validate non-empty names.
  for (const friend of friends) {
    const sanitized = sanitizeAvatarName(friend.name);
    if (!sanitized) {
      return NextResponse.json(
        { error: 'All friends must have a name' },
        { status: 400 },
      );
    }
    friend.name = sanitized;
  }

  // Validate image files.
  for (const friend of friends) {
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
  const existingAvatars = await db.query.avatars.findMany({
    where: eq(avatars.userId, userId),
  });

  const updatedIds = new Set(friends.filter((f) => f.id).map((f) => f.id!));
  const deletedIds = new Set(deletions);

  const untouchedActiveCount = existingAvatars.filter(
    (a) => a.isActive && !updatedIds.has(a.id) && !deletedIds.has(a.id),
  ).length;
  const payloadActiveCount = friends.filter((f) => f.isActive).length;

  if (untouchedActiveCount + payloadActiveCount > 6) {
    return NextResponse.json(
      { error: 'Maximum 6 active friends allowed' },
      { status: 400 },
    );
  }

  // Delete friends.
  if (deletions.length > 0) {
    // Clean up blob storage for deleted friends.
    const toDelete = existingAvatars.filter(
      (a) => deletedIds.has(a.id) && a.imageUrl,
    );
    for (const avatar of toDelete) {
      if (
        avatar.imageUrl &&
        avatar.imageUrl.startsWith('https://') &&
        !isAuthDisabled()
      ) {
        try {
          await del(avatar.imageUrl);
        } catch (error) {
          console.error(`Failed to delete blob for avatar ${avatar.id}`, error);
        }
      }
    }

    await db
      .delete(avatars)
      .where(and(eq(avatars.userId, userId), inArray(avatars.id, deletions)));
  }

  // Process updates and creates.
  for (const friend of friends) {
    let avatarId: number;

    if (friend.id) {
      // Update existing friend.
      const [existing] = await db
        .select({ id: avatars.id })
        .from(avatars)
        .where(and(eq(avatars.id, friend.id), eq(avatars.userId, userId)))
        .limit(1);
      if (!existing) continue;
      avatarId = friend.id;

      await db
        .update(avatars)
        .set({
          name: friend.name,
          isActive: friend.isActive,
          order: friend.order,
        })
        .where(and(eq(avatars.id, avatarId), eq(avatars.userId, userId)));
    } else {
      // Create new friend.
      const [inserted] = await db
        .insert(avatars)
        .values({
          userId,
          name: friend.name,
          order: friend.order,
          isActive: friend.isActive,
        })
        .returning({ id: avatars.id });
      if (!inserted) continue;
      avatarId = inserted.id;
    }

    // Handle image actions.
    if (friend.imageAction === 'upload') {
      const key = friend.id ? `image_${friend.id}` : `image_${friend.tempId}`;
      const file = formData.get(key) as File;
      const inputBuffer = Buffer.from(await file.arrayBuffer());
      const processed = await processAvatarImage(inputBuffer);

      let imageUrl: string;
      if (isAuthDisabled()) {
        const base64 = processed.toString('base64');
        imageUrl = `data:${PROCESSED_AVATAR_CONTENT_TYPE};base64,${base64}`;
      } else {
        const pathname = `${userId}/${avatarId}.webp`;
        const blob = await put(pathname, processed, {
          access: 'private',
          contentType: PROCESSED_AVATAR_CONTENT_TYPE,
          addRandomSuffix: false,
          allowOverwrite: true,
        });
        imageUrl = blob.url;
      }

      await db
        .update(avatars)
        .set({ imageUrl })
        .where(and(eq(avatars.id, avatarId), eq(avatars.userId, userId)));
    } else if (friend.imageAction === 'delete') {
      // Delete image but keep the friend.
      const existing = existingAvatars.find((a) => a.id === friend.id);
      if (
        existing?.imageUrl &&
        existing.imageUrl.startsWith('https://') &&
        !isAuthDisabled()
      ) {
        try {
          await del(existing.imageUrl);
        } catch (error) {
          console.error(`Failed to delete blob for avatar ${friend.id}`, error);
        }
      }
      await db
        .update(avatars)
        .set({ imageUrl: null })
        .where(and(eq(avatars.id, avatarId), eq(avatars.userId, userId)));
    }
  }

  // Return full updated list.
  const updatedAvatars = await db.query.avatars.findMany({
    where: eq(avatars.userId, userId),
    orderBy: avatars.order,
  });

  return NextResponse.json({
    friends: updatedAvatars.map((a) => ({
      id: a.id,
      name: a.name,
      image: a.imageUrl
        ? a.imageUrl.startsWith('/')
          ? a.imageUrl
          : `/api/avatar/image/${a.id}?v=${a.updatedAt.getTime()}`
        : null,
      isActive: a.isActive,
      order: a.order,
    })),
  });
}
