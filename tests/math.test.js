import test from 'node:test';
import assert from 'node:assert/strict';

function add(a, b) {
  return a + b;
}

test('adds two numbers correctly', () => {
  assert.equal(add(2, 2), 5); // Intentional failure for CI demonstration
});

test('handles zero', () => {
  assert.equal(add(7, 0), 7);
});
