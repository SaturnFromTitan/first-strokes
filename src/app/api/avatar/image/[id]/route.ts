import { get } from '@vercel/blob';
import { and, eq } from 'drizzle-orm';
import { type NextRequest, NextResponse } from 'next/server';

import { getAuthSession } from '~/server/auth-session';
import { db } from '~/server/db';
import { avatars } from '~/server/db/schema';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const session = await getAuthSession();
  const userId = session?.user?.id;

  if (!userId) {
    return new NextResponse('Unauthorized', { status: 401 });
  }

  const { id } = await params;
  const avatarId = Number(id);
  if (Number.isNaN(avatarId)) {
    return new NextResponse('Invalid avatar id', { status: 400 });
  }

  const avatar = await db.query.avatars.findFirst({
    where: and(eq(avatars.id, avatarId), eq(avatars.userId, userId)),
  });

  if (!avatar) {
    return new NextResponse('Not found', { status: 404 });
  }

  const { imageUrl } = avatar;

  if (imageUrl.startsWith('data:')) {
    const [meta, base64] = imageUrl.split(',');
    const contentType =
      meta?.match(/data:(.*?);/)?.[1] ?? 'application/octet-stream';
    const buffer = Buffer.from(base64 ?? '', 'base64');
    return new NextResponse(buffer, {
      headers: { 'Content-Type': contentType, 'Cache-Control': 'no-store' },
    });
  }

  if (imageUrl.startsWith('/')) {
    return NextResponse.redirect(new URL(imageUrl, request.url));
  }

  if (!imageUrl.startsWith('https://') && !imageUrl.startsWith('http://')) {
    return new NextResponse('Invalid image URL', { status: 400 });
  }

  const result = await get(imageUrl, { access: 'private' });

  if (result?.statusCode !== 200) {
    return new NextResponse('Not found', { status: 404 });
  }

  return new NextResponse(result.stream, {
    headers: {
      'Content-Type': result.blob.contentType,
      'Cache-Control': 'private, max-age=31536000, immutable',
    },
  });
}
