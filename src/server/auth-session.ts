import type { Session } from 'next-auth';

import { auth } from '~/auth';
import { DEV_USER_ID } from '~/lib/constants';
import { isAuthDisabled } from '~/lib/dev-mode';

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
  if (isAuthDisabled()) {
    return DUMMY_SESSION;
  }

  return auth();
}
