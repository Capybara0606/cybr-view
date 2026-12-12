# Firebase provisioned for the private CYBR VIEW integration

12 Dec 2026. This is staging infrastructure, **not** an online CYBR VIEW beta.

- Created a Firebase project separate from the live project. Verified Spark (USD 0/month). Google Analytics and the optional Gemini setup were not enabled.
- Registered a staging web app without Firebase Hosting. Enabled Email/Password Authentication. Google sign-in was not enabled.
- Created Realtime Database in us-central1 in locked mode with root read/write set to false. An unauthenticated request to the database returned HTTP 401, Permission denied. No customer content was uploaded.
- The previously published integrated demo remains a separate browser-only workflow. No changes were made to production, the existing demo, or Metricool.

## Remains before publishing

Adapt the signed-in review API from the [isolated candidate](STAGING-PREFLIGHT.md) to the hosted runtime. Do not deploy its emulator owner token, hard-coded demo identity, in-memory sessions or loopback server. Use an isolated same-origin HTTPS Worker with revocable sessions, strict origin checks for mutations, explicit staging-project pinning, and scoped credentials for intake; anonymous and unassigned identities must not be able to retrieve content. Do not open default database rules to connect the app. Deploy only after the editor-to-reviewer path, approval isolation and permissions are verified with the hosted provider and fictitious content. Do not enable billing or use any production data or keys.
