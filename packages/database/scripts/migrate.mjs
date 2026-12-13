import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Pool } from 'pg';

const packageDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repositoryEnv = resolve(packageDirectory, '../../.env');
if (process.env.NODE_ENV !== 'production' && existsSync(repositoryEnv)) {
  process.loadEnvFile(repositoryEnv);
}

const nodeEnv = process.env.NODE_ENV ?? 'development';
if (!['development', 'test'].includes(nodeEnv)) {
  throw new Error('Local migration runner only supports development and test environments');
}

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error('DATABASE_URL is required to run local migrations');

const databaseUrl = new URL(connectionString);
const normalizedHost = databaseUrl.hostname.replace(/^\[|\]$/g, '');
if (!['localhost', '127.0.0.1', '::1'].includes(normalizedHost)) {
  throw new Error('Local migration runner only connects to loopback database hosts');
}

const pool = new Pool({ connectionString, max: 1, connectionTimeoutMillis: 3000 });

try {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS civicwatch_schema_migrations (
      name text PRIMARY KEY,
      sha256 text NOT NULL,
      applied_at timestamptz NOT NULL DEFAULT now()
    )
  `);

  const migrationsDirectory = resolve(packageDirectory, 'migrations');
  const files = (await readdir(migrationsDirectory))
    .filter((file) => /^\d{4}_[a-z0-9_]+\.sql$/.test(file))
    .sort();

  for (const file of files) {
    const sql = await readFile(resolve(migrationsDirectory, file), 'utf8');
    const sha256 = createHash('sha256').update(sql).digest('hex');
    const previous = await pool.query(
      'SELECT sha256 FROM civicwatch_schema_migrations WHERE name = $1',
      [file],
    );

    if (previous.rowCount) {
      if (previous.rows[0].sha256 !== sha256) {
        throw new Error(`Applied migration ${file} has changed; create a new migration instead`);
      }
      continue;
    }

    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query(sql);
      await client.query(
        'INSERT INTO civicwatch_schema_migrations (name, sha256) VALUES ($1, $2)',
        [file, sha256],
      );
      await client.query('COMMIT');
      console.log(`Applied ${file}`);
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
} finally {
  await pool.end();
}
