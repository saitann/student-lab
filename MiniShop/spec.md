# Stock rule

You have to order at least 1 of an item, and never more than the shop has.
Each item gets only one line in the cart.

# Normal action

The user adds a product, and the cart updates with one row for that product.
The server uses the catalog price to calculate the total.

# Invalid action

The server rejects unknown products, duplicate rows, zero quantities, text quantities,
and quantities above the product stock.
It ignores any price sent by the browser.

# After reload

The browser restores only saved product IDs and quantities.
It sends these values to the server again before showing the cart.

# Out of scope today (online payment)
Online payment is not part of today's work.