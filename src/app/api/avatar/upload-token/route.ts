import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { NextResponse } from 'next/server';

import { isDevMode } from '~/lib/dev-mode';
import {
  ALLOWED_CONTENT_TYPES,
  MAX_FILE_SIZE_BYTES,
} from '~/lib/upload-constants';
import { getAuthSession } from '~/server/auth-session';

export async function POST(request: Request): Promise<NextResponse> {
  if (isDevMode()) {
    return NextResponse.json(
      { error: 'Use data URL upload in dev mode' },
      { status: 400 },
    );
  }

  const body = (await request.json()) as HandleUploadBody;

  const session = await getAuthSession();
  const userId = session?.user?.id;

  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        const pathUserId = pathname.split('/')[0];
        if (pathUserId !== userId) {
          throw new Error('Pathname userId does not match authenticated user');
        }

        return {
          allowedContentTypes: ALLOWED_CONTENT_TYPES,
          maximumSizeInBytes: MAX_FILE_SIZE_BYTES,
          addRandomSuffix: false,
          tokenPayload: JSON.stringify({ userId }),
        };
      },
      onUploadCompleted: async () => {
        // Database persistence happens in server actions called by the UI.
      },
    });

    return NextResponse.json(jsonResponse);
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 400 },
    );
  }
}
