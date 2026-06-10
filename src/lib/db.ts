// src/lib/db.ts
import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set in the environment variables.');
}

// Next.js automatically loads .env variables, so we don't need dotenv here
export const sql = neon(process.env.DATABASE_URL);