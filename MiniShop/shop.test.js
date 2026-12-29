const test = require('node:test');
const assert = require('node:assert/strict');
const { quote } = require('./quote');
const { createServer } = require('./server');
const book = { id: 'book', quantity: 2 };
const pen = { id: 'pen', quantity: 1 };
test('empty cart', () => assert.equal(quote([]).totalCents, 0));
test('two notebooks and one pen cost $27', () =>
  assert.equal(quote([book, pen]).totalCents, 2700));
test('server ignores a price supplied by the browser', () =>
  assert.equal(quote([{ ...book, priceCents: 1 }]).totalCents, 2400));
test('reject zero, negative, fractional and text quantities', () => {
  for (const quantity of [0, -1, 1.5, '2'])
    assert.throws(() => quote([{ id: 'pen', quantity }]), RangeError);
});
test('reject invalid carts and unknown products', () => {
  for (const input of [null, {}, [null], [{ id: 'ghost', quantity: 1 }]])
    assert.throws(() => quote(input), RangeError);
});
test('reject duplicate rows and totals above stock', () => {
  for (const input of [[book, book], [{ id: 'book', quantity: 3 }], [{ id: 'lamp', quantity: 1 }]])
    assert.throws(() => quote(input), RangeError);
});
test('check the live HTTP routes', async t => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const url = 'http://127.0.0.1:' + server.address().port;
  const products = await (await fetch(url + '/api/products')).json();
  assert.equal(products.length, 6);
  const send = body => fetch(url + '/api/quote', { method: 'POST', body });
  assert.equal((await send('bad json')).status, 400);
  assert.equal((await send('[{"id":"book","quantity":3}]')).status, 400);
  const result = await send(JSON.stringify([book, pen]));
  assert.equal(result.status, 200);
  assert.equal((await result.json()).totalCents, 2700);
});
