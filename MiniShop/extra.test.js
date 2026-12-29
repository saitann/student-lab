const test = require('node:test');
const assert = require('node:assert/strict');
const { quote } = require('./quote');

// 3 pens x 300 cents = 900 cents
test('three pens cost 900 cents', () => {
  assert.equal(quote([{ id: 'pen', quantity: 3 }]).totalCents, 900);
});

// pen stock is 8: 8 is allowed, 9 is not
test('can order all 8 pens, but not 9', () => {
  assert.equal(quote([{ id: 'pen', quantity: 8 }]).totalCents, 2400);
  assert.throws(() => quote([{ id: 'pen', quantity: 9 }]), RangeError);
});