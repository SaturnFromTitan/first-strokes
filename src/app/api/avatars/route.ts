import { asc, eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';

import { getAuthSession } from '~/server/auth-session';
import { DEFAULT_AVATAR_TEMPLATES } from '~/lib/default-avatars';
import { db } from '~/server/db';
import { avatars } from '~/server/db/schema';

export async function GET() {
  const session = await getAuthSession();
  const userId = session?.user?.id;

  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let userAvatars = await db.query.avatars.findMany({
    where: eq(avatars.userId, userId),
    orderBy: asc(avatars.order),
  });

  if (userAvatars.length === 0) {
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

    userAvatars = insertedAvatars.sort((a, b) => a.order - b.order);
  }

  return NextResponse.json(
    userAvatars.map((avatar) => ({
      id: avatar.id,
      name: avatar.name,
      image: avatar.imageUrl,
    })),
  );
}
