import type { Session } from 'next-auth';

import { auth } from '~/auth';
import { isDevMode } from '~/lib/dev-mode';

export const DEV_USER_ID = '00000000-0000-0000-0000-000000000000';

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
 * Returns the current session. In dev mode returns a fixed dummy session
 * without calling NextAuth; otherwise delegates to auth().
 */
export async function getAuthSession(): Promise<Session | null> {
  if (isDevMode()) {
    return DUMMY_SESSION;
  }

  return auth();
}
