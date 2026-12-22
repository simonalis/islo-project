# Approved hackathon scope
Based on the requirements approved in chat, with QR requested in the approval reply.

- One store, multiple configurable perks, separate balances per customer/perk.
- Owner dashboard to create/edit perks and customers, search by any linked phone, add stamps, redeem rewards, and inspect history.
- Customers view all cards, progress, earned rewards, linked family numbers, and history.
- One account can link multiple phone numbers and pool stamps/rewards.
- Duplicate phone ownership is rejected within the store.
- Stamps and redemption are owner actions. Redemption cannot proceed without an earned reward and cannot be repeated.
- Preserve earned rewards when offers change. Unfinished cards retain original terms until completion.
- Responsive desktop/mobile UI; fictional demo data and explicit demo role selection.
- Persistent shared storage for cross-device presentation, plus an independent standalone backup.
- Reset the presentation scenario.
- Generate scannable member QR cards, scan using owner camera, and support QR image upload/manual fallback. QR contains a member code, not phone numbers, and authorizes no account mutations.
- Save a card image and provide a home-screen web wallet option. Real native Apple/Google Wallet passes remain outside this release; the approved QR alternative is implemented.
- Test and package a hackathon demo without Islo Views.

Production SMS, payment/POS integrations, native pass issuer enrollment, and production authorization/customer enrollment remain future work.
