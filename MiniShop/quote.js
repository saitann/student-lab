const products = require('./products');
function quote(items) {
  if (!Array.isArray(items)) throw new RangeError('Cart must be an array');

  const seen = new Set();
  let totalCents = 0;
  for (const item of items) {
    if (item === null || typeof item !== 'object' || Array.isArray(item)) {
      throw new RangeError('Cart item must be an object');
    }
    if (typeof item.id !== 'string' || item.id.length === 0) {
      throw new RangeError('Product id is required');
    }
    if (seen.has(item.id)) throw new RangeError('Duplicate product');
    seen.add(item.id);
    if (!Number.isInteger(item.quantity) || item.quantity < 1) {
      throw new RangeError('Quantity must be a positive integer');
    }

    const product = products.find(p => p.id === item.id);
    if (!product) throw new RangeError('Unknown product');
    if (item.quantity > product.stock) throw new RangeError('Quantity exceeds stock');
    const lineTotalCents = product.priceCents * item.quantity;
    totalCents += lineTotalCents;
  }
  return { totalCents };
}
module.exports = { quote };
