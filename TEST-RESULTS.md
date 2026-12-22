# Verification — Perk 1.0.0

Verified on 2026-12-22 using Node 26.15.1 and Playwright Chromium.

- 7 domain/API test groups passed (`npm test`). Includes business rules, phone uniqueness/family aliases, customer data filtering, owner mutation restrictions, persistent state across server restart, idempotent request replay, reset generation checks, origin checks, and offline download attachment.
- 7 browser scenarios passed (`playwright test demo.spec.mjs`). Includes separate owner/customer browser sessions with shared updates, phone-based customer creation, QR PNG export/upload round trip, camera scanning with synthetic frames, camera permission-denial fallback, offer preservation, mobile layouts, account validation, customer preview, web-wallet guidance, offline data/session refresh, and double-click protection.
- 1 embedded-preview scenario passed (`playwright test embed.spec.mjs`). Confirms the self-contained copy can run with an opaque sandbox origin and unavailable browser storage, while clearly reporting session-only data.
- Desktop and 390px mobile screenshots captured and visually reviewed. The downloadable member card contains a functioning QR member code.
- Local release service `/api/health` responded with app=perk, version=1.0.0, ok=true. Offline backup returned as a download attachment.

Camera tests used an actual browser video element fed synthetic QR frames. Physical devices and native OS home-screen installation were not tested. No native Apple/Google Wallet pass is included. Public HTTPS smoke checks must occur after approval and creation of a public share.

Public HTTPS release smoke checks passed on 2026-12-22 at 16:23 UTC: owner/customer sessions, cross-device stamp sync, QR display and PNG download, owner QR image scan, offline HTML download, and reset sync. No browser errors. Starting demo data restored.
