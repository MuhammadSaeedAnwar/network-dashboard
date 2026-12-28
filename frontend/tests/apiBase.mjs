import assert from 'node:assert/strict';
import { apiBase } from '../src/apiBase.ts';
const hosted = 'https://dashboard.example';
for (const value of [undefined, '', 'http://api.example', 'https://localhost:8000',
  'https://127.1', 'https://[::1]', 'https://user:pw@api.example', '/api', 'bad']) {
  assert.equal(apiBase(value, hosted), null);
}
assert.equal(apiBase('https://api.example/', hosted), 'https://api.example');
assert.equal(apiBase(undefined, 'http://localhost:5173'), 'http://localhost:8000');
