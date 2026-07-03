import fs from 'fs';
import path from 'path';
import { getPool } from './mysql';

export async function runSchema() {
  const pool = getPool();
  const schemaPath = path.join(process.cwd(), 'src/server/db/schema.sql');
  const sql = fs.readFileSync(schemaPath, 'utf-8');

  // Split on ';' naive approach; acceptable for this simple schema file.
  const statements = sql
    .split(';')
    .map(s => s.trim())
    .filter(Boolean);

  for (const stmt of statements) {
    await pool.query(stmt);
  }
}

