import assert from 'node:assert/strict';
import test from 'node:test';
import { apiHealthSchema } from '../dist/index.js';

test('health response accepts the development foundation contract', () => {
  assert.equal(
    apiHealthSchema.parse({ status: 'ok', mode: 'development-foundation' }).status,
    'ok',
  );
});

test('health response rejects unknown modes', () => {
  assert.equal(apiHealthSchema.safeParse({ status: 'ok', mode: 'production' }).success, false);
});
