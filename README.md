# ShopLedger

ShopLedger is a small Express application for retail and wholesale billing, inventory, customer credit (khata), and GST invoice reporting. This ZIP-extracted project was used for a GeekforGeeks challenge to find and fix three existing application issues with Codex.

## Challenge fixes

1. **Last sellable unit rejected:** inventory validation now allows orders equal to available sellable stock and rejects quantities above it. Reserved units remain excluded from sellable stock.
2. **Cancellation did not restore stock:** cancelling an order now adds its committed line quantities back to physical stock. The existing cancelled status check prevents a second cancellation from restoring stock again.
3. **GST reconciliation showed mismatches:** invoice figures now use the shared order-pricing calculation, including HSN-specific GST slabs and coupon discount rules, so invoices reconcile with the order ledger.

## Features

- Point-of-sale order entry and printable GST invoices
- Product inventory with wholesale reservations and reorder indicators
- Customer accounts, khata balances, settlements, and reports
- JSON-file persistence for local development

## Screenshots

The POS view shows a product with one sellable unit remaining. The audit view shows the GST reconciliation after the fix; customer names are hidden in the screenshot.

![ShopLedger POS with one unit of A2 Gir Cow Ghee available](screenshots/shopledger-pos.jpg)

![GST audit showing all eight active invoices balanced](screenshots/gst-audit.jpg)

## Project layout

- `server.js` — Express application and route registration
- `routes/` — product, order, customer, and report endpoints
- `lib/` — inventory, pricing, invoice, ledger, order, and report logic
- `public/` — browser interface, styles, and JavaScript
- `data/db.json` — local JSON data store
- `test/` — Node.js built-in test suite
- `docs/architecture.svg` — architecture diagram

## Run locally

Requires Node.js and npm.

```sh
npm install
Copy-Item data/db.example.json data/db.json
npm start
```

The database copy command above is for PowerShell. On macOS or Linux, use `cp data/db.example.json data/db.json`. The live `data/db.json` file is ignored by Git and is not part of the public repository.

Open <http://localhost:3000>. Set the `PORT` environment variable to use another port.

## Run tests

```sh
node --test
```

The tests use Node's built-in `node:test` and `node:assert` modules and keep their data in memory. The package's `npm test` script is still a placeholder.

## Data and configuration

The app reads and writes `data/db.json` during normal use. Back up local data before manually exercising order or cancellation flows. Configure shop details with `SHOP_NAME`, `SHOP_TAGLINE`, `SHOP_ADDRESS`, `SHOP_PHONE`, `SHOP_GSTIN`, and `SHOP_STATE_CODE`. The admin export endpoint is disabled unless `ADMIN_KEY` is set in the environment. Keep `.env` and local database files private; never publish customer or transaction information.

See [AGENTS.md](AGENTS.md) for contributor and testing guidelines.
