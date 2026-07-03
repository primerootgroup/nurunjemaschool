import { getPool } from './mysql';
import { seedFromLocalMock } from './seedFromLocalMock';

// One-time seed helper (intended for local dev)
export async function seedAllIfEmpty() {
  const pool = getPool();

  // Check one table to decide emptiness
  const [rows] = await pool.query('SELECT COUNT(*) as cnt FROM students');
  const cnt = (rows as any[])[0]?.cnt ?? 0;
  if (cnt > 0) return;

  await seedFromLocalMock(pool);
}




