# MiniShop student workspace

Copy this folder before editing. Open only your copy in VS Code. Use Node.js 22 or newer.
Run `node server.js`, then open http://127.0.0.1:3000 in a browser. Stop with Ctrl+C.
In a second terminal run `node --test shop.test.js`. Only the empty-cart test should pass at first.
This project needs no npm install, database, payment details or API key.

## What to build
Read the lab handout. Write spec.md and plan.md before editing. Add .github/copilot-instructions.md.
Start in public/app.js and quote.js. Read index.html for control IDs. Keep shop.test.js and add cases.

## Interface
- GET /api/products returns the catalog. Each product has id, name, detail, category, stock and priceCents.
- POST /api/quote takes a JSON array, for example `[{"id":"book","quantity":2},{"id":"pen","quantity":1}]`.
- Return `{"totalCents":2700}` for that cart. Reject bad input with RangeError in quote.js. The server returns 400 with an error message.
- Use a single row per id. Reject duplicates, unknown IDs and quantities outside 1 through stock. Ignore any submitted price.
- Keep only product IDs and quantities in browser storage. Recheck them on reload. Never send personal data.
- If port 3000 is taken, set PORT to 3001 and open http://127.0.0.1:3001 instead.

## Hand in
Complete review.md and include the actual test results, one browser check, an AI suggestion you changed and your final project.
When offline, manually implement the next small step and note which AI actions you could not try. Save the project for Day 2.
