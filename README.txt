SCUBA ROWING PERFORMANCE CENTER — STARTER PACKAGE

What is included
- index.html: responsive dark dashboard preview for laptop and phone.
- CSV import controls for Concept2 workout exports and heart-rate CSV files.
- Calculations for total distance, total rowing time, average pace, average HR (when present), recent sessions, and pace trend.

Important: this is a front-end prototype, not a deployed live service. It does not contain your Concept2 token and does not connect to Samsung Health directly.

What is required for true live sync
1) Hosting: deploy the dashboard and a private backend on a hosting provider with HTTPS.
2) Concept2: use the Concept2 Logbook API. Keep the access token on the backend only, never in browser JavaScript. Concept2 documents GET /api/users/me/results and OAuth2/token use:
   https://log.concept2.com/developers/documentation/
3) Galaxy Watch: Samsung Health syncs watch data to Health Connect on the Android phone with user permission. A native Android companion app using Health Connect APIs is required to read this data and send approved fields to the backend. A normal website cannot directly read Health Connect on its own.
   Samsung docs:
   https://developer.samsung.com/health/health-connect-faq.html
   https://developer.samsung.com/health/blog/en/accessing-samsung-health-data-through-health-connect
4) Configure the backend to store credentials securely, normalize timestamps/time zones, deduplicate samples, and refresh data only when new synced records are available.

Security
- The token visible in the original screenshot should be revoked and replaced.
- Never paste the replacement token into this HTML file, a public repository, or a browser form.
- Store secrets only in the hosting provider's encrypted environment variables or a server-side secret manager.
- Request read-only Concept2 scopes (user:read,results:read) where OAuth app configuration permits.

CSV import
The prototype expects a header row. Concept2 fields should include date, distance (meters), and time (seconds). Optional average heart rate can be included. HR CSV should include a heart rate / bpm / hr column.
