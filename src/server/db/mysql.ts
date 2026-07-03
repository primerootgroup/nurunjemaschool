import mysql from 'mysql2/promise';

declare global {
  // eslint-disable-next-line no-var
  var __nns_mysql_pool: mysql.Pool | undefined;
}

function required(name: string): string {
  const v = process.env[name];
  if (!v || v.trim() === '') {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return v;
}

export function getPool() {
  if (global.__nns_mysql_pool) return global.__nns_mysql_pool;

  const host = required('DB_HOST');
  const user = required('DB_USER');
  const password = required('DB_PASSWORD');
  const database = required('DB_NAME');
  const portRaw = process.env.DB_PORT;
  const port = portRaw ? Number(portRaw) : 3306;

  global.__nns_mysql_pool = mysql.createPool({
    host,
    user,
    password,
    database,
    port,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });

  return global.__nns_mysql_pool;
}

