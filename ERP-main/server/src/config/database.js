import mysql from 'mysql2/promise';
import { env } from './env.js';

const databaseUrl = new URL(env.MYSQL_URL);

export const pool = mysql.createPool({
  host: databaseUrl.hostname,
  port: Number(databaseUrl.port || 3306),
  user: decodeURIComponent(databaseUrl.username),
  password: decodeURIComponent(databaseUrl.password),
  database: databaseUrl.pathname.slice(1),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  decimalNumbers: true,
  supportBigNumbers: true,
  bigNumberStrings: true,
  timezone: 'Z',
});

export async function closeDatabase() {
  await pool.end();
}
