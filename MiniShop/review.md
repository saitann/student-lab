# Pull request summary

## What changed and why
The cart accepted invalid input and did not count quantities in the total.
I changed quote.js to check the cart and calculate totals, and public/app.js for the page and cart.
I added extra.test.js, spec.md, plan.md, tasks.md and Copilot instructions.

## Checks I ran
Command: node --test shop.test.js extra.test.js
Before: 7 supplied tests, 1 passed, 6 failed.
After: 9 tests, 9 passed, 0 failed.
Browser: I added 1 notebook and 3 pens. Expected $21.00.
It first showed $15.00 because an old server was running.
After restarting the server, it showed $21.00.
Browser: 1 notebook and 5 pencils showed $19.50, as expected.
Stock limit: a 3rd notebook was refused with "Quantity exceeds stock".
The cart stayed at 2 notebooks, $24.00.
Reload: the cart was still there after refreshing, total $24.00.
Search "pen" showed Pen, Pencil and Pen tray.
The Paper category showed only Notebook and Sketch pad.
Sorting by price low to high ordered the visible items correctly.
All cart and catalog checks in the lab handout passed.

## Review decision
I changed the stock rule that Copilot wrote in spec.md into my own words,
because the lab asked for my own words.

## Still untested
None of the planned browser checks.
