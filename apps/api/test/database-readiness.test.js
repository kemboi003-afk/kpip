import assert from 'node:assert/strict';
import test from 'node:test';
import { DatabaseReadinessService } from '../dist/database-readiness.service.js';

function makeClient(query) {
  return { pool: { query, end: async () => undefined } };
}

test('readiness reports missing database configuration', async () => {
  const readiness = new DatabaseReadinessService(null, false);
  assert.equal(await readiness.getState(), 'not-configured');
});

test('readiness checks the database with a constant query', async () => {
  let queryText;
  const readiness = new DatabaseReadinessService(
    makeClient(async (text) => {
      queryText = text;
    }),
    true,
  );
  assert.equal(await readiness.getState(), 'available');
  assert.equal(queryText, 'SELECT 1');
});

test('readiness reports database connection errors without exposing details', async () => {
  const readiness = new DatabaseReadinessService(
    makeClient(async () => {
      throw new Error('sensitive connection details');
    }),
    true,
  );
  assert.equal(await readiness.getState(), 'unavailable');
});
