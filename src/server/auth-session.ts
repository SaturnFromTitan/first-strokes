import type { Session } from 'next-auth';

import { auth } from '~/auth';
import { isLocalhostFromRequest } from '~/lib/localhost';
import { isLocalhostFromHeaders } from '~/server/localhost';

export const DEV_USER_ID = 'dev-user-id';

const DUMMY_SESSION: Session = {
  user: {
    id: DEV_USER_ID,
    name: 'Dev User',
    email: 'dev@localhost',
    image: null,
  },
  expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
};

/**
 * Returns the current session. On localhost returns a fixed dummy session
 * without calling NextAuth; otherwise delegates to auth().
 * Pass the request in route handlers when available; in server actions omit it.
 */
export async function getAuthSession(
  request?: Request,
): Promise<Session | null> {
  const isLocalhost = request
    ? isLocalhostFromRequest(request)
    : await isLocalhostFromHeaders();

  if (isLocalhost) {
    return DUMMY_SESSION;
  }

  return auth();
}
