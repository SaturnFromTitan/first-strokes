/**
 * Ensures the dev user exists in the DB for localhost development.
 * Run before starting the dev server (e.g. via `just seed-dev` or as part of `just start`).
 * Load .env so DATABASE_URL is set.
 */
import 'dotenv/config';

import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';

import { DEV_USER_ID } from '../src/lib/constants';
import { users } from '../src/server/db/schema';

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.warn('seed-dev-user: DATABASE_URL not set, skipping');
    process.exit(0);
  }

  const conn = postgres(url, { max: 1 });
  const db = drizzle(conn, { schema: { users } });

  await db
    .insert(users)
    .values({
      id: DEV_USER_ID,
      name: 'Dev User',
      email: 'dev@localhost',
    })
    .onConflictDoNothing({ target: users.id });

  await conn.end();
  console.log('seed-dev-user: dev user ready');
}

main().catch((err) => {
  console.error('seed-dev-user:', err);
  process.exit(1);
});
