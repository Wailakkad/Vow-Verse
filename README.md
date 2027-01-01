# Vow & Verse — Digital Wedding Invitation Studio

A mobile-first editorial landing page, order request flow, and private admin dashboard for **Vow & Verse**, built with React 19, TypeScript (strict), Tailwind CSS v4, GSAP with ScrollTrigger, Express, Zod, and Google Sheets order storage via a Google Apps Script web app.

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env` and fill in your values (never commit `.env`):

   ```bash
   cp .env.example .env
   ```

   - `WHATSAPP_NUMBER` — Studio WhatsApp number in international digits only (for example `33612345678`).
   - `INSTAGRAM_URL` — Full URL to your Instagram profile. Hidden in the footer when blank.
   - `SHEET_WEBAPP_URL` — Deployed Google Apps Script web app URL (`https://...`). Called server-side only.
   - `SHEET_API_SECRET` — Shared secret checked by your Apps Script web app. Never exposed to the browser or logged.
   - `ADMIN_USERNAME` — Username for `/admin/login`.
   - `ADMIN_PASSWORD` — Password for `/admin/login`.
   - `SESSION_SECRET` — Long random string used to sign the 8-hour HTTP-only session cookie.

3. **Run in development**

   ```bash
   npm run dev
   ```

   Opens on `http://localhost:3000`.

4. **Build and run in production**

   ```bash
   npm run build
   npm start
   ```

## Google Apps Script Web App Contract

Only the Express server calls `SHEET_WEBAPP_URL` using `POST` with JSON, following redirects, with a 12-second timeout and no automatic retries on `create`. Every response must return JSON with `ok: true` (HTTP `200` with `ok: false` is treated as a failure).

- **Create order**:
  `{ "secret": "...", "action": "create", "order": { "name", "whatsapp", "email", "weddingDate", "package", "design", "message" } }` → `{ "ok": true, "id": "..." }`
- **List orders**:
  `{ "secret": "...", "action": "list" }` → `{ "ok": true, "orders": [...] }`
- **Update status**:
  `{ "secret": "...", "action": "status", "id": "...", "status": "..." }` → `{ "ok": true }`

## Admin Dashboard

- `/admin/login` — Rate-limited login checked server-side with timing-safe comparison against `ADMIN_USERNAME` and `ADMIN_PASSWORD`. Issues a signed, HTTP-only, `Secure`, `SameSite=None; Partitioned` cookie valid for 8 hours.
- `/admin` — Protected dashboard displaying orders newest first, totals by status, search, status filter, per-client WhatsApp button, status updates (`New`, `Contacted`, `Paid`, `In progress`, `Draft sent`, `Delivered`, `Cancelled`), and formula-injection-safe CSV export (`/api/admin/orders/export`).
- Both `/admin*` pages and `/api/admin*` routes emit `X-Robots-Tag: noindex, nofollow` and `Cache-Control: no-store`.

## Editing Studio Content & Pricing

All designs, demo links, videos, included lists, packages, prices, steps, and FAQ copy live in one typed configuration file:

- `src/config/studio.ts`
