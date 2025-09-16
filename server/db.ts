import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgres://app:secret@localhost:5432/messages_db'
});

export const query = (text: string, params?: any[]) => pool.query(text, params);