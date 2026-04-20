import type { Session } from 'next-auth';

import { auth } from '~/auth';
import { DEV_USER_ID } from '~/lib/constants';
import { isAuthDisabled } from '~/lib/dev-mode';
import { db } from '~/server/db';
import { users } from '~/server/db/schema';

const DUMMY_SESSION: Session = {
  user: {
    id: DEV_USER_ID,
    name: 'Dev User',
    email: 'dev@localhost',
    image: null,
  },
  expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
};

let devUserEnsured = false;

async function ensureDevUser() {
  if (devUserEnsured) return;
  await db
    .insert(users)
    .values({
      id: DEV_USER_ID,
      name: 'Dev User',
      email: 'dev@localhost',
    })
    .onConflictDoNothing({ target: users.id });
  devUserEnsured = true;
}

/**
 * Returns the current session. In dev mode returns a fixed dummy session
 * without calling NextAuth; otherwise delegates to auth().
 */
export async function getAuthSession(): Promise<Session | null> {
  if (isAuthDisabled()) {
    await ensureDevUser();
    return DUMMY_SESSION;
  }

  return auth();
}
