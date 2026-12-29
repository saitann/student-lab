const find = id => document.getElementById(id);
const money = cents => '$' + (cents / 100).toFixed(2);
let products = [];
let cart = [];
let cartTotalCents = 0;
const cartKey = 'minishop-cart';
function el(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}
function showProducts() {
  const search = find('query').value.trim().toLowerCase();
  const category = find('category').value;
  const sort = find('sort').value;
  const visible = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(search);
    const matchesCategory = !category || product.category === category;
    return matchesSearch && matchesCategory;
  });
  if (sort === 'asc') visible.sort((a, b) => a.priceCents - b.priceCents);
  if (sort === 'desc') visible.sort((a, b) => b.priceCents - a.priceCents);

  const list = find('products');
  list.replaceChildren();
  if (!visible.length) {
    list.append(el('p', 'No products match.'));
    return;
  }
  for (const p of visible) {
    const card = el('article', '');
    const add = el('button', p.stock ? 'Add to cart' : 'Out of stock');
    add.disabled = !p.stock;
    add.addEventListener('click', () => change(p.id, 1));
    card.append(el('small', p.category + ' / ' + p.stock + ' in stock'),
      el('h3', p.name), el('span', p.detail), el('strong', money(p.priceCents)), add);
    list.append(card);
  }
}
async function getQuote(items) {
  const response = await fetch('/api/quote', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(items)
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result.totalCents;
}
async function change(id, delta) {
  const proposed = cart.map(item => ({ id: item.id, quantity: item.quantity }));
  const existing = proposed.find(item => item.id === id);
  if (existing) existing.quantity += delta;
  else if (delta > 0) proposed.push({ id, quantity: delta });
  const valid = proposed.filter(item => item.quantity > 0);

  try {
    const totalCents = await getQuote(valid);
    cart = valid;
    cartTotalCents = totalCents;
    localStorage.setItem(cartKey, JSON.stringify(
      cart.map(item => ({ id: item.id, quantity: item.quantity }))
    ));
    find('notice').textContent = '';
    showCart();
  } catch (error) {
    find('notice').textContent = error.message || 'Cannot update the cart.';
  }
}
function showCart() {
  const container = find('cart');
  container.replaceChildren();
  if (!cart.length) {
    container.append(el('p', 'Your cart is empty.'));
  } else {
    for (const item of cart) {
      const product = products.find(p => p.id === item.id);
      if (!product) continue;
      const row = el('article', '');
      const controls = el('div', '');
      const minus = el('button', 'Minus');
      const plus = el('button', 'Plus');
      const remove = el('button', 'Remove');
      minus.addEventListener('click', () => change(item.id, -1));
      plus.addEventListener('click', () => change(item.id, 1));
      remove.addEventListener('click', () => change(item.id, -item.quantity));
      controls.append(minus, el('span', String(item.quantity)), plus, remove);
      row.append(el('strong', product.name), controls);
      container.append(row);
    }
  }
  find('total').textContent = money(cartTotalCents);
}
async function restoreCart() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(cartKey) || '[]');
  } catch {
    saved = [];
  }
  if (!Array.isArray(saved)) saved = [];
  const proposed = saved
    .filter(item => item && typeof item.id === 'string' && Number.isInteger(item.quantity))
    .map(item => ({ id: item.id, quantity: item.quantity }));

  try {
    cartTotalCents = await getQuote(proposed);
    cart = proposed;
    localStorage.setItem(cartKey, JSON.stringify(
      cart.map(item => ({ id: item.id, quantity: item.quantity }))
    ));
  } catch (error) {
    cart = [];
    cartTotalCents = 0;
    localStorage.removeItem(cartKey);
    find('notice').textContent = error.message || 'Cannot restore the cart.';
  }
  showCart();
}
for (const id of ['query', 'category', 'sort']) find(id).addEventListener('input', showProducts);
fetch('/api/products').then(r => r.json()).then(data => {
  products = data;
  showProducts();
  return restoreCart();
}).catch(() => { find('notice').textContent = 'Cannot load products.'; });
