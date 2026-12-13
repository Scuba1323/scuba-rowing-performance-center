# Scuba Rowing API backend

This is a small Node.js service that reads rowing workouts from the Concept2 Logbook and keeps the Concept2 token on the server.

## Important security notes

- Never put the real Concept2 token in GitHub, HTML, JavaScript, screenshots, or chat.
- Set `CONCEPT2_TOKEN` only in Render's private Environment settings.
- Set a long, unique `DASHBOARD_PASSWORD` in Render. The workout endpoint requires this password in the `X-Dashboard-Password` request header.
- Keep this repository public only if you are comfortable with the source code being public. It must never contain credentials or personal workout exports.

## Render settings

- Runtime: Node
- Build command: `npm install`
- Start command: `npm start`
- Root directory: `scuba-rowing-backend` if these files are uploaded into that folder; otherwise leave blank if these files are placed at repository root.
- Environment variables: `CONCEPT2_TOKEN`, `DASHBOARD_PASSWORD`, and `ALLOWED_ORIGIN`.

The free Render instance may spin down when idle. A paid instance is not required just to begin testing.

## Endpoints

- `GET /health` — service health and whether a Concept2 token is configured (does not reveal the token).
- `GET /api/concept2/workouts` — fetches paginated rower workouts. Requires `X-Dashboard-Password`.

Optional query parameters: `from=YYYY-MM-DD` and `to=YYYY-MM-DD`.

This is the backend foundation only. The static dashboard still needs a frontend update to call this API and request the dashboard password before live workouts will appear.
