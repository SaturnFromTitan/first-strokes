import { put } from '@vercel/blob';
import { and, eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';

import { isAuthDisabled } from '~/lib/dev-mode';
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

export const maxDuration = 15;

/**
 * Unified avatar upload endpoint.
 * - Accepts a multipart file upload (avatarId + file)
 * - Resizes & converts to WebP via sharp
 * - In dev mode: stores as base64 data URL in DB
 * - In production: uploads processed WebP to Vercel Blob, stores blob URL in DB
 */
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

  const avatarId = formData.get('avatarId');
  const file = formData.get('file');

  if (
    typeof avatarId !== 'string' ||
    !(file instanceof File) ||
    file.size === 0
  ) {
    return NextResponse.json(
      { error: 'Missing or invalid avatarId or file' },
      { status: 400 },
    );
  }

  const id = Number.parseInt(avatarId, 10);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: 'Invalid avatarId' }, { status: 400 });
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

  // Verify ownership before doing any processing.
  const [exists] = await db
    .select({ id: avatars.id })
    .from(avatars)
    .where(and(eq(avatars.id, id), eq(avatars.userId, userId)))
    .limit(1);
  if (!exists) {
    return NextResponse.json({ error: 'Avatar not found' }, { status: 404 });
  }

  let processed: Buffer;
  try {
    const inputBuffer = Buffer.from(await file.arrayBuffer());
    processed = await processAvatarImage(inputBuffer);
  } catch (error) {
    console.error('Failed to process image', error);
    return NextResponse.json(
      { error: 'Failed to process image' },
      { status: 400 },
    );
  }

  let imageUrl: string;
  if (isAuthDisabled()) {
    // Dev: store as data URL in DB
    const base64 = processed.toString('base64');
    imageUrl = `data:${PROCESSED_AVATAR_CONTENT_TYPE};base64,${base64}`;
  } else {
    // Prod: upload processed WebP to Vercel Blob
    const pathname = `${userId}/${id}.webp`;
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
    .where(and(eq(avatars.id, id), eq(avatars.userId, userId)));

  return NextResponse.json({ ok: true });
}
