const products = require('./products');
function quote(items) {
  // TODO 1. Reject invalid inputs with RangeError. See shop.test.js.
  // TODO 2. Use the catalog price. Check quantity, stock and duplicate IDs.
  // TODO 3. Correct the quantity bug and add your own regression test.
  let totalCents = 0;
  for (const item of items) {
    const product = products.find(p => p.id === item.id);
    totalCents += product.priceCents;
  }
  return { totalCents };
}
module.exports = { quote };
