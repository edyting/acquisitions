import 'dotenv/config';

import { neon, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';

if (process.env.NODE_ENV === 'development') {
  neonConfig.fetchEndpoint = 'postgres://neon:npg@localhost:5432/neondb';
  neonConfig.useSecureWebSocket = false;
  neonConfig.poolQueryViaFetch = true;
}

if (!process.env.DATABASE_URL) {
  // Fail fast with a clear message rather than a generic NeonDbError
  throw new Error(
    'DATABASE_URL environment variable is not set. Please configure your Neon connection string in a .env file.'
  );
}

// In development, optionally route Neon traffic through a local Neon Local proxy.
// This lets you use a Postgres-style connection string like
// postgres://neon:npg@neon-local:5432/neondb while still using the
// @neondatabase/serverless driver.
if (process.env.NODE_ENV !== 'production' && process.env.NEON_LOCAL_ENDPOINT) {
  neonConfig.fetchEndpoint = process.env.NEON_LOCAL_ENDPOINT;
}

const sql = neon(process.env.DATABASE_URL);

const db = drizzle(sql);

export { db, sql };
