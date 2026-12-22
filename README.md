# Perk — Tigers hackathon entry

**Team:** Tigers · **Member:** Simona

[Live demo](https://bvzt5hj2zx1058pd3xpjgclxj.fr-1.share.islo.dev) — temporary public demo; expires 2026-12-23 at 16:23 UTC and requires its sandbox to remain running.
A digital replacement for paper loyalty cards, with a store-owner dashboard and a customer web wallet.

## Run locally
Requires Node.js 22.13+ (tested with Node 26.15.1).

```sh
npm ci
npm run build
npm start
```

Open http://localhost:3000. The server listens on 0.0.0.0, stores shared state in `data/perk.sqlite`, and polls for cross-device updates every 2.5 seconds. Configure `PORT`, `PERK_DB`, and `PERK_SECURE_COOKIE=true` when serving via HTTPS. Do not mount the SQLite database from a multi-instance deployment: use one application instance for this demo.

## Demo roles
The landing page offers an openly accessible owner role and phone-based demo customer selection. This is intentionally a fictional hackathon demonstration, **not production authentication**. Anyone with access can select the owner role, modify sample data, and reset the shared demo. Use fictional information only. Customer sessions receive only their own account data; mutation endpoints require an owner session. An owner may preview a customer without switching the underlying session.

Sample customers:
- Morgan family: +12025550142 or +12025550143 (same account), member P-1042
- Jamie Chen: +12025550144, member P-1043
- Sam Rivera: +12025550145, member P-1044

## Supported flows
- Create/edit perks, qualifying purchase descriptions, stamp thresholds, and reward names.
- Create/edit customers with 1–10 international phone numbers. Numbers must be unique within the store.
- Independent progress per account per perk; linked family numbers share one balance.
- Earn rewards at the threshold; additional purchases continue the next card.
- Earned rewards preserve the reward name at earning time. In-progress cards keep their original offer when the owner edits a perk; the next card uses the latest offer.
- Redemption consumes one earned entitlement and leaves other rewards and stamps alone.
- SQLite-backed state and sessions survive server restart. Mutation requests have transactional idempotency keys; repeated network delivery does not issue extra stamps.
- Customer activity, owner activity, and presentation reset.
- QR member card (`PERK1:P-1042` format), camera scanning, QR image upload, manual code fallback, and downloadable PNG member cards. Codes identify accounts and never authorize mutations by themselves.
- Installable web-wallet manifest and home-screen guidance. This is **not** an Apple Wallet / Google Wallet pass. Native pass issuance and real SMS are not implemented.

## Offline presentation backup
`release/perk-offline.html` is a single self-contained HTML file. Download it and open it directly in a modern browser. It needs no server, libraries, or external network requests. State uses browser localStorage and role selection uses sessionStorage. It is independent of the hosted demo and does not sync between devices. The UI warns when storage is blocked; in that case state lasts only while that page remains open. Browser settings can clear saved data. Use the hosted HTTPS app for camera access and installation; QR image upload and manual lookup are available as fallbacks.

## Verification
```sh
npm test
npx playwright install chromium
npm run test:browser
```
The automated suite exercises rule invariants, phone aliases and uniqueness, role restrictions, customer data filtering, idempotency, reset generation checks, server restart persistence, cross-device browser updates, offer versioning, QR export/upload round trip, camera scanning with a synthetic video stream, permission denial fallback, mobile overflow, and offline refresh persistence.

Physical camera behavior and native installation can vary by device; allow camera permissions on an HTTPS browser page. Native Wallet passes are not claimed or tested.

## Release
See `DEMO.md` for a 3-minute presentation script and `RELEASE.md` for the release proposal and operational limitations. Dockerfile is provided as an alternative one-instance packaging method. Do not publish the source workspace or `data/` as static files; the server only serves `public/`.

## Screenshots

![Owner dashboard](docs/owner-desktop.png)

![Customer wallet](docs/customer-mobile.png)

![QR member card](docs/customer-qr-mobile.png)
