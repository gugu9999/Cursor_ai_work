import pg from 'pg';
import { dbConfig } from './config.js';

const { Pool } = pg;

const pool = new Pool(dbConfig);

export async function query(text, params) {
  const client = await pool.connect();
  try {
    return await client.query(text, params);
  } finally {
    client.release();
  }
}

export async function testConnection() {
  const result = await query('SELECT 1 as value');
  return result.rows[0]?.value === 1;
}

export { pool };
