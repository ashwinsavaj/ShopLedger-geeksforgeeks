# Repository Guidelines

## Project Structure & Module Organization

This repository is a small Node.js/Express billing and inventory application. `server.js` assembles the Express app; `routes/` contains API handlers for products, orders, customers, and reports; `lib/` holds business logic for pricing, tax, inventory, orders, ledger, invoices, and reports. The browser interface is in `public/` (`index.html`, `css/`, and `js/`). `config.js` contains application settings, `data/db.json` is the local data store, and `docs/architecture.svg` illustrates the architecture. Keep new logic in `lib/` and expose it through the appropriate route module.

## Build, Test, and Development Commands

- `npm install` installs dependencies from `package-lock.json`.
- `npm start` runs the server at `http://localhost:3000` (or the port set in `PORT`).
- `npm test` is currently a placeholder that exits with an error; no project test suite or build step is configured.

When changing behavior, manually exercise the affected API and browser flow until automated tests are added.

## Coding Style & Naming Conventions

Follow the existing CommonJS and ES5 style: `var`, `require`, and callback functions; use two spaces for indentation and terminate statements with semicolons. Use lower camel case for functions and variables, and descriptive lower-case filenames (for example, `lib/inventory.js`). Keep route handlers focused on request validation and responses, with reusable business rules in `lib/`. Preserve the established JSON shapes returned by existing endpoints.

## Testing Guidelines

test before any changes or fixes. Use Node's built-in `node:test` and `node:assert` in `test/`, and run `node --test`. The package `npm test` script remains a placeholder. Cover both successful operations and validation/error cases, especially where orders affect stock, ledger balances, or persisted data.

## Commit & Pull Request Guidelines

Git history is not included in this checkout, so no repository-specific commit convention can be confirmed. Use short imperative commit subjects (for example, `Validate order quantities`). Pull requests should explain the user-visible change, note relevant API or data format changes, list verification steps, and include screenshots for interface changes. Link related issues when available.

## Security & Data Configuration

The app persists operational data in `data/db.json`; preserve existing records when making changes and avoid committing real customer or transaction data. Review `config.js` before deployment: it currently includes an admin key and shop details in source, so deployment-specific secrets and private settings must not be exposed in shared changes.
