const find = id => document.getElementById(id);
const money = cents => '$' + (cents / 100).toFixed(2);
let products = [];
let cart = [];
function el(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}
function showProducts() {
  // TODO: Read query, category and sort. Show a message for no matches.
  const visible = products.slice();
  const list = find('products');
  list.replaceChildren();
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
  // TODO: Build a proposed cart. Merge repeated IDs and remove zero rows.
  // Ask getQuote to check it before saving anything. Show any error in notice.
  find('notice').textContent = 'Implement the cart in public/app.js';
}
// TODO: Display quantities, remove controls and the total. Restore on reload.
for (const id of ['query', 'category', 'sort']) find(id).addEventListener('input', showProducts);
fetch('/api/products').then(r => r.json()).then(data => {
  products = data;
  showProducts();
}).catch(() => { find('notice').textContent = 'Cannot load products.'; });
