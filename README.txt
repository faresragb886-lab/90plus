90 PLUS — Live data setup

Files:
- index.html: mobile-friendly app frontend
- worker.js: Cloudflare Worker proxy. It keeps the API key on the server.

Required setup (guardian should assist with account creation and any paid decisions):
1. Create an API-Football account and obtain an API key. Check current plan limits and coverage.
2. Create a Cloudflare Worker and paste worker.js.
3. Add a Worker secret named API_FOOTBALL_KEY with the API key value.
4. Deploy the Worker.
5. Host index.html on the same domain/origin under which the Worker handles /api/* routes, or change API_BASE in index.html to your Worker URL and configure CORS to that exact origin.
6. Test /api/fixtures?live=all and /api/fixtures?date=YYYY-MM-DD&timezone=Africa/Cairo.
7. Check API provider terms, logo/data rights, rate limits, and attribution before public/commercial release.

Important:
- No API key is included in these files.
- The app is NOT live-connected until the Worker is deployed, the secret is set, and a successful API response is verified.
- The sample league ID 39 is the English Premier League; change it to a league ID supported by your API plan.
- This is a starter integration, not a finished production backend. Add authentication/rate limiting and restrict CORS to your app domain before public release.
