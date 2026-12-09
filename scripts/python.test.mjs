import test from 'node:test';
import assert from 'node:assert/strict';
import { findPython } from './python.mjs';

const host = (versions) => (command) => versions[command] ?? null;

test('keeps python3 when it is new enough', () => {
  assert.deepEqual(findPython(host({ python3: [3, 13], 'python3.12': [3, 12] })),
    { command: 'python3', version: '3.13' });
});
test('passes over a python3 without tomllib', () => {
  assert.deepEqual(findPython(host({ python3: [3, 9], 'python3.11': [3, 11] })),
    { command: 'python3.11', version: '3.11' });
});
test('finds nothing when every Python is too old', () => {
  assert.equal(findPython(host({ python3: [3, 9], python: [2, 7] })), null);
});
