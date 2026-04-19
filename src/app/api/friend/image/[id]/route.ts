import { get } from '@vercel/blob';
import { and, eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';

import { getAuthSession } from '~/server/auth-session';
import { db } from '~/server/db';
import { friends } from '~/server/db/schema';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const session = await getAuthSession();
  const userId = session?.user?.id;

  if (!userId) {
    return new NextResponse('Unauthorized', { status: 401 });
  }

  const { id } = await params;
  const friendId = Number(id);
  if (Number.isNaN(friendId)) {
    return new NextResponse('Invalid friend id', { status: 400 });
  }

  const friend = await db.query.friends.findFirst({
    where: and(eq(friends.id, friendId), eq(friends.userId, userId)),
  });

  if (!friend) {
    return new NextResponse('Not found', { status: 404 });
  }

  const { imageUrl } = friend;

  if (!imageUrl) {
    return new NextResponse('No image', { status: 404 });
  }

  if (imageUrl.startsWith('data:')) {
    const [meta, base64] = imageUrl.split(',');
    const contentType =
      meta?.match(/data:(.*?);/)?.[1] ?? 'application/octet-stream';
    const buffer = Buffer.from(base64 ?? '', 'base64');
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'private, max-age=31536000',
      },
    });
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
      'Cache-Control': 'private, max-age=31536000',
    },
  });
}
