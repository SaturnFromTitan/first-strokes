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

/**
 * Dev-only: accepts multipart file upload and stores image as data URL in DB.
 * Avoids passing large base64 through Server Actions (RSC nesting limit).
 */
export async function POST(request: Request): Promise<NextResponse> {
  if (!isAuthDisabled()) {
    return NextResponse.json(
      { error: 'Use Blob upload in production' },
      { status: 400 },
    );
  }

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

  const buffer = await file.arrayBuffer();
  const base64 = Buffer.from(buffer).toString('base64');
  const dataUrl = `data:${file.type};base64,${base64}`;

  await db
    .update(avatars)
    .set({ imageUrl: dataUrl })
    .where(and(eq(avatars.id, id), eq(avatars.userId, userId)));

  return NextResponse.json({ ok: true });
}
