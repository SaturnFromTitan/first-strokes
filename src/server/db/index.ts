import { neon } from '@neondatabase/serverless';
import { drizzle as drizzleNeon } from 'drizzle-orm/neon-http';
import {
  drizzle as drizzlePg,
  type PostgresJsDatabase,
} from 'drizzle-orm/postgres-js';
import postgres from 'postgres';

import { env } from '~/env';
import * as schema from './schema';

// Neon's HTTP driver only speaks to Neon's SQL-over-HTTP proxy. Local dev runs against vanilla
// Postgres in Docker, so we fall back to postgres-js in that case. Both drivers expose the same
// chainable query-builder API, so a single typed surface is fine.
const isNeon = /\.neon\.tech(?::|\/|$)/i.test(env.DATABASE_URL);

const client = isNeon
  ? drizzleNeon(neon(env.DATABASE_URL), { schema })
  : drizzlePg(postgres(env.DATABASE_URL), { schema });

export const db = client as unknown as PostgresJsDatabase<typeof schema>;
