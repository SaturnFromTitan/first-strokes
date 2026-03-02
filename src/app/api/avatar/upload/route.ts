import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { NextResponse } from 'next/server';

import { isLocalhostFromRequest } from '~/lib/localhost';
import { getAuthSession } from '~/server/auth-session';

const ALLOWED_CONTENT_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_FILE_SIZE_BYTES = 4 * 1024 * 1024;

export async function POST(request: Request): Promise<NextResponse> {
  if (isLocalhostFromRequest(request)) {
    return NextResponse.json(
      { error: 'Use data URL upload on localhost' },
      { status: 400 },
    );
  }

  const body = (await request.json()) as HandleUploadBody;

  const session = await getAuthSession(request);
  const userId = session?.user?.id;

  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => ({
        allowedContentTypes: ALLOWED_CONTENT_TYPES,
        maximumSizeInBytes: MAX_FILE_SIZE_BYTES,
        addRandomSuffix: false,
        tokenPayload: JSON.stringify({ userId }),
      }),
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
