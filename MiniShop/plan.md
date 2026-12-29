# MiniShop implementation plan

1. Catalog: load `GET /api/products` in `public/app.js`.
2. Catalog: add search, category filtering, and price sorting using existing control IDs in `public/index.html`; update `public/app.js`.
3. Catalog: show a no-results message and no-match screen state in `public/app.js`.
4. Quote: implement strict cart validation in `quote.js`, including array shape and quantity rules.
5. Quote: reject duplicate IDs and unknown IDs in `quote.js`.
6. Quote: reject quantities below 1, above stock, or not numeric integer values in `quote.js`.
7. Quote: calculate totals in integer cents from catalog prices in `quote.js` and ignore submitted prices.
8. Server: keep `POST /api/quote` in `server.js` returning 400 for `RangeError`; change only if a review finds a gap.
9. Cart: build one proposed row per product ID in `public/app.js`, merging IDs and removing zero rows.
10. Cart: send the proposed row list to `/api/quote` before saving it in `public/app.js`.
11. Cart: show quantities, remove controls, the total, and server errors in `public/app.js`.
12. Storage: save only product IDs and quantities in browser storage from `public/app.js`.
13. Reload: restore only saved IDs and quantities, recheck them with `/api/quote`, then show the cart in `public/app.js`.
14. Tests: keep existing expectations in `shop.test.js` and add only missing validation or regression cases.
15. Verify: run `node --test shop.test.js` inside MiniShop and keep all existing tests passing.
16. Browser: check add, remove, invalid stock, reload, and total behavior; record one check in `review.md`.
