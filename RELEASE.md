# Perk 1.0.0 — published demo

## Prepared artifacts
- `public/`: browser application and web app manifest.
- `server.mjs` + `src/domain.js`: shared SQLite demo service.
- `release/perk-offline.html`: self-contained offline backup.
- `release/member-card.png`: actual downloadable QR member card generated during browser verification.
- `release/owner-desktop.png`, `release/owner-mobile.png`, `release/customer-card-mobile.png`, `release/customer-mobile.png`: presentation screenshots.
- `README.md`, `REQUIREMENTS.md`, `DEMO.md`: run instructions, approved scope, and presentation script.

## Approved hosted release
- Service: a direct Islo port share on this chat’s existing sandbox, port 3000.
- Visibility: **public**, so hackathon attendees can open it without Islo membership.
- Duration: 24 hours from creation of the share.
- Access: anyone with the URL can use demo customer selection and the demo owner role, including editing and resetting shared fictional data.
- Costs/resources: reuse the existing sandbox; no new hosting account, paid subscription, Line, or Machine is proposed. Existing sandbox usage follows the current Islo plan. No exact monetary charge is promised.
- Availability: the URL expires after its TTL; the app also needs its process and sandbox to remain running. This is a temporary demo, not durable production hosting. Extend availability or move to managed hosting separately if a longer event window is needed.
- Public access approved in chat on 2026-12-22; share created and verified successfully. No Islo Views.

## Release verification after publication
Check `/api/health`, load the landing page through the actual HTTPS URL, open an owner and customer session, verify a shared stamp update, and scan/upload the member QR. If the share proxy changes host/origin behavior, fix and recheck same-origin requests before reporting success.

## Demo limitations
Role selection and phone sign-in are intentionally simulated; SMS verification and native Wallet passes are not enabled. Uploaded card images are decoded locally, not sent to a third party. Camera capture is only active while its dialog is open. The standalone backup stores data on one browser and never syncs with the server.

## Live demo

https://bvzt5hj2zx1058pd3xpjgclxj.fr-1.share.islo.dev

Public share expires at 2026-12-23T16:23:14Z. Requires the sandbox and demo server to remain running.

Public HTTPS browser smoke checks passed: owner and customer sessions, cross-device stamp sync, member QR display and PNG download, owner QR image scan, offline download, and reset sync. No browser errors. Demo restored to its initial presentation data. See release/live-verification.json.
