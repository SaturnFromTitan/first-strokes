import { NextResponse } from 'next/server';

import { isLocalhostFromRequest } from '~/lib/localhost';
import { DEV_USER_ID } from '~/server/auth-session';

const DUMMY_USER = {
  id: DEV_USER_ID,
  name: 'Dev User',
  email: 'dev@localhost',
  image: null,
};

export async function GET(request: Request): Promise<NextResponse> {
  if (!isLocalhostFromRequest(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 401 });
  }

  return NextResponse.json({ user: DUMMY_USER });
}
