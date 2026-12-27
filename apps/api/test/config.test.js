import assert from 'node:assert/strict';
import test from 'node:test';
import { loadRuntimeConfig } from '../dist/config.js';

test('runtime config applies safe local defaults', () => {
  assert.deepEqual(loadRuntimeConfig({}), {
    nodeEnv: 'development',
    apiPort: 4000,
    databaseUrl: null,
  });
});

test('runtime config rejects invalid port values', () => {
  assert.throws(() => loadRuntimeConfig({ API_PORT: '0' }), /API_PORT/);
  assert.throws(() => loadRuntimeConfig({ API_PORT: '4000x' }), /API_PORT/);
});

test('runtime config rejects unknown environments', () => {
  assert.throws(() => loadRuntimeConfig({ NODE_ENV: 'preview' }), /NODE_ENV/);
});

test('production config requires a PostgreSQL database URL', () => {
  assert.throws(() => loadRuntimeConfig({ NODE_ENV: 'production' }), /DATABASE_URL/);
});

test('runtime config rejects non-PostgreSQL URLs', () => {
  assert.throws(() => loadRuntimeConfig({ DATABASE_URL: 'https://example.test' }), /DATABASE_URL/);
});

test('development config rejects non-loopback database hosts', () => {
  assert.throws(
    () => loadRuntimeConfig({ DATABASE_URL: 'postgresql://user:pass@db.example.test/civicwatch' }),
    /DATABASE_URL/,
  );
});
