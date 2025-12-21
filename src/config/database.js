import 'dotenv/config';

import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';

if (!process.env.DATABASE_URL) {
  // Fail fast with a clear message rather than a generic NeonDbError
  throw new Error('DATABASE_URL environment variable is not set. Please configure your Neon connection string in a .env file.');
}

const sql = neon(process.env.DATABASE_URL);

const db = drizzle(sql);

export { db, sql };
