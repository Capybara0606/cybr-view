# Hosted authentication bridge: local verification

13 Dec 2026. Private-beta preparation only. **No hosted beta was deployed.**

Added an isolated Web API adapter for the locked staging Firebase project and same-origin authentication middleware. The code rejects a mismatched project or Database origin, uses the Firebase REST provider as the authority for identity, and keeps end-user RTDB role checks and conditional writes. The staging session design stores only a hash of the opaque browser session ID; it encrypts the short-lived Firebase token in a private D1 session store and checks the current account/allowlist on each request. The cookie is Secure, HttpOnly and SameSite=Strict. D1 is for sessions only; not approvals or versions.

`node --test staging.test.mjs` returned 5/5 using a simulated upstream and SQLite D1-compatible test harness. Verified: project and token rejection; disabled/revoked user handling in the fixture; conditional-write conflict instead of overwriting; persistent sessions across two independent handler instances; authenticated HTTP boundary, protected response caching, logout and origin checks. These tests do **not** demonstrate live account revocation, live D1, or live Firebase review transactions.

Remains before release: connect the implemented middleware to the authenticated editor/catalog, exact-version review, and media handlers; configure private runtime bindings and staging-only writer; enable Shorts/Design only on the private staging host instead of bypassing the predecessor's loopback guard; verify editor/reviewer/unassigned cross-browser, approval V1 vs V2, and direct media denial using fictional assets. Do not repurpose production credentials or publish emulator artifacts.

Provider references: [Firebase Auth REST](https://firebase.google.com/docs/reference/rest/auth), [RTDB REST write semantics](https://firebase.google.com/docs/database/rest/save-data).
