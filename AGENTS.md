# Agent guide

## Layout

- `src/domain.js` owns demo state, validation, account and perk rules, and customer snapshots. Keep the same rules for hosted and offline flows.
- `server.mjs` serves the Express API and persists state, sessions, and idempotent operations in SQLite. `src/transport.js` selects the hosted API or offline browser storage; `src/app.js`, `src/index.html`, and `src/style.css` provide the UI.
- `build.mjs` generates ignored `public/` (hosted app) and `release/perk-offline.html` (standalone copy). Edit their sources, not generated output. `tools/` contains demo capture and public smoke utilities.
- `test/*.test.mjs` covers domain and API behavior; `test/browser/*.spec.mjs` covers hosted and offline browser flows. `playwright.config.mjs` starts a local test server.

## Conventions and boundaries

- This is a fictional, single-store hackathon demo. Owner selection and customer phone selection are demo sign-in, not production authentication. Keep customer snapshots scoped to one account and owner-only mutations in both hosted and offline paths.
- Preserve earned reward names and unfinished card terms when a perk changes. Keep stamp, redemption, reset, and idempotency behavior aligned between `src/domain.js`, the API, and the offline transport.
- The QR payload identifies a member account; it must not contain phone numbers or authorize mutations. The standalone backup stores state only in its browser and does not sync with the hosted service.
- The project uses Node ES modules and the built-in Node test runner. `.node-version` pins Node 26.15.1; `package.json` declares Node 22.13 or newer.

## Documented verification

- Install and build: `npm ci`, then `npm run build`.
- Unit and API checks: `npm test`.
- Browser checks: `npx playwright install chromium`, then `npm run test:browser` after the build. Browser tests write artifacts under ignored `release/` and use the server configured in `playwright.config.mjs`.
- See `README.md` for local startup (`npm start`), environment variables, and demo limits. Use repository CI for execution when working on a source-only Machine.
