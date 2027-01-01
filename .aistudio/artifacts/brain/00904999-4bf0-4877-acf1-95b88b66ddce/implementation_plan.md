# Vow & Verse — Digital Wedding Invitation Studio

A mobile-first, editorial landing page and order-request flow for **Vow & Verse**, faithfully translating the attached Olive Seal envelope mockup into smooth, tactile motion backed by a local SQLite database and Node server.

## User Review & Critical Decisions

> [!IMPORTANT]
> Because the clarifying questions were skipped, this plan adopts the recommended defaults below. Let me know before approving if you want any of these changed.

- **Runtime Stack (Workspace Alignment)**: This environment runs **Vite + React 19 + TypeScript (strict) + Tailwind CSS v4 + Express (`server.ts`)** rather than Next.js App Router. I will build on this exact stack with **GSAP + ScrollTrigger**, **SQLite (`better-sqlite3`)**, and **Zod**, running on your own Node server with zero cloud database, email service, or payment integration.
- **Collection Scope (3 Suites, Built-In Demos)**: Only **Olive Seal** appears in the attached design. I will launch the collection with **Olive Seal** as the featured primary suite plus **two complementary editorial suites** (defined together in one typed configuration module) and **built-in interactive live demo views** so every "Open live demo" action works immediately without dead external links.
- **Staged Delivery Matching Your Process**:
  - **Milestone 1 (First Build & Preview)**: Envelope opening (skippable) + Design Collection with live interactive demo previews, matching the attached mockup.
  - **Milestone 2 (After Your Approval)**: What Guests See, How It Works, Pricing, Questions (FAQ), Order Form + Express/SQLite backend, Footer, README, and `.env.example`.
  - **Milestone 3 (Verification)**: Production build check, live form validation/submission/rate-limit/honeypot verification against SQLite, reporting only what was actually tested.

### Missing Assets & Configuration Inventory

The attached mockup provides the visual reference only. The following standalone assets and details are not provided yet:

| Asset / Setting | Needed For | Preview Approach |
| :--- | :--- | :--- |
| **Wax seal artwork** (transparent PNG/SVG with `V&V` laurel stamp & twine) | Envelope seam & invitation preview | Custom layered SVG + CSS shaded wax seal matching the burgundy oxblood finish |
| **Linen & olive paper grain textures** | Tactile envelope & warm linen background depth | Lightweight CSS/SVG subtle organic paper-grain surface pattern |
| **Botanical olive sprig & V&V crest** | Brand lockup & Olive Seal phone preview | Crisp inline vector crest and olive-branch linework |
| **Couple sample photography** | Phone preview & "What guests see" gallery | Clean art-directed portrait placeholders clearly labeled for easy swap (no invented stock portraits or external URLs) |
| **Optional background music track** (MP3/OGG) | Signature package live demo audio toggle | Gentle opt-in ambient chord preview or muted toggle slot awaiting your licensed audio file |
| **WhatsApp number** | "Continue on WhatsApp" prefilled deep link | Configured via server-side environment variable (`WHATSAPP_NUMBER`) with a clear placeholder in `.env.example` |
| **Instagram link** | Footer social link | Configured via environment variable (`INSTAGRAM_URL`) with a clear placeholder in `.env.example` |
| **Custom domain / demo URLs** | Collection live demo links | Defaulting to built-in demo routes inside the app; swappable to external URLs in one typed config object |

> [!NOTE]
> Per your instructions, I will **not** invoke AI image generation unless you explicitly ask for generated imagery. You can drop in real photography, wax seal renders, or audio files at any time.

---

## 1. Overview & Core Concept

- **What It Does**: Gives engaged couples a tactile first impression of a Vow & Verse digital wedding invitation—starting inside a sealed olive envelope that opens smoothly to reveal the invitation collection—before guiding them cleanly through what guests experience, the 3-step studio process, transparent pricing, common questions, and a validated order-request form that hands off smoothly to WhatsApp.
- **Target Audience**: Engaged couples browsing primarily on phones (390 px baseline) who want done-for-you editorial digital invitations shared via a single link, with desktop viewers getting a spacious editorial showcase.
- **Key Value**: Calm, tactile presentation with zero invented testimonials, zero fake counters, and zero artificial urgency. Every price, turnaround promise, and refund term comes strictly from your studio copy.

## 2. User Experience & Visual Design

### Key User Flows

1. **Envelope Opening (Skippable)**:
   - Opens on the sealed botanical olive envelope bearing the gold V&V crest, wordmark, headline (*"They'll want to open it twice."*), supporting line (*"Digital wedding invitations, made for you and shared in one link."*), sculpted oxblood wax seal with twine, primary ivory CTA (*"Open a sample →"*), and quiet underlined *"Skip to collection"* link.
   - Clicking *"Open a sample"* breaks/fades the wax seal and smoothly parts the angled olive envelope flaps to reveal the warm linen collection stage underneath (also triggered smoothly as the user scrolls past the fold, or bypassed instantly via *"Skip to collection"*).
2. **Design Collection & Live Demos**:
   - Opens on **01. The Collection — Olive Seal** framed in a crisp mobile handset mockup flanked by the parted olive envelope edges on desktop, with quiet *Featuring* notes, solid burgundy *"Open live demo"* button, and underlined *"Order this design · €79"* button.
   - Two additional suites sit below in an editorial rhythm (easy to swap or expand from the single typed config module). Clicking *"Open live demo"* opens an interactive invitation preview modal/route simulating the guest experience (envelope tap-to-open, names, date, countdown, map/calendar preview, RSVP teaser).
   - Clicking *"Order this design"* scrolls directly to the order form with both **design** and **package** prefilled.
3. **Full Landing Journey (Milestone 2)**:
   - **What Guests See**: Editorial breakdown of the guest flow inside one link (opening animation, schedule & venue map, calendar add, photos, RSVP).
   - **How It Works**: The three exact studio steps with clean editorial numbering (`01`, `02`, `03`).
   - **Pricing**: Clear, quiet comparison of **Save the date (€35)**, **Signature (€79)**, and **Bespoke (from €179)** with delivery timing (*first draft within 3 days of receiving all details; Bespoke timing agreed with you*) and refund policy (*full refund if you cancel before we start your draft*). Each tier button prefills the order form.
   - **Questions**: Accessible keyboard-friendly FAQ accordion addressing turnaround, revisions, hosting duration, updates, and refunds.
   - **Order Form & WhatsApp Handoff**: Clean labeled form (name, WhatsApp with country code, email optional, wedding date, package, design, message optional). Prevents double submission, displays server validation errors clearly, and only shows the generated request number + *"Continue on WhatsApp"* button (with prefilled summary message) after SQLite confirms the save succeeded.
   - **Quiet Footer**: Brand wordmark, section links, Instagram link (from config), delivery/refund note, and copyright.

### Visual Identity & Theme

- **Aesthetic Direction**: Tactile heirloom stationery—blind-embossed olive envelope, deep oxblood wax seal, raw warm linen paper, fine hairline rules, and generous editorial whitespace.
- **Color Palette**:
  - *Primary Envelope Canvas*: Botanical Olive (`#3F4D36` / `#4A5640` with subtle deeper crease shadows `#303B29`).
  - *Editorial Content Canvas*: Raw Linen Ivory (`#F6F3EC` with hairline rule `#DDD7CB` and muted card tint `#EFEAE0`).
  - *Primary Accent (10% budget)*: Wax Seal Oxblood (`#6B212E` hover `#541823`).
  - *Highlight Foil*: Antique Brass/Gold (`#BFA26A` strictly for crest, subtle double-arch border, and fine rules).
  - *Ink*: Deep Olive Charcoal (`#232B1E`) on linen; Warm Linen (`#F6F3EC`) on olive, maintaining WCAG AA contrast across all states.
- **Typography & Hierarchy**:
  - *Display & Editorial Headings*: `Cormorant Garamond` (regular & italic, refined high-contrast serif matching the mockup's tall expressive silhouette) with `text-wrap: balance`.
  - *Body & Interface Copy*: `DM Sans` (clean, legible neutral sans at 15–16 px with comfortable line-height; `tabular-nums` for prices, dates, and request numbers).
  - *Zero-Pill Discipline*: Unboxed text metadata separated by subtle typographic dividers, quiet underlined links, no floating badges or decorative status dots.
- **Motion & Accessibility**:
  - GSAP + ScrollTrigger animating strictly compositor-friendly properties (`transform` and `opacity`) for the wax seal break, envelope flap parting, handset reveal, and gentle section entrances.
  - Full `prefers-reduced-motion` support: disables flap travel/parallax and transitions immediately so all content is accessible with zero delay.
  - Mobile-first at 390 px, fluidly scaling up to 1440 px with proper `focus-visible` outlines, $\ge 44\text{px}$ mobile touch targets, and keyboard navigation throughout.

## 3. Key Product Decisions & Trade-Offs

- **Staged Preview First (Opening + Collection)**:
  - *Chosen Approach*: Build and preview the envelope opening and collection first before writing the rest of the sections and backend.
  - *Why*: Follows your explicit 4-step process and lets you verify the tactile feel, flap motion, typography, and colors before we wire the full funnel and database.
- **Vite + React + Express Instead of Next.js**:
  - *Chosen Approach*: Keep this workspace's native Vite + React + Express runtime (`server.ts`) with strict TypeScript, Zod, and `better-sqlite3`.
  - *Why*: Runs immediately inside this preview environment with live hot-free builds, full Node server control, and single-command production hosting.
  - *Alternative Considered*: Scaffolding Next.js App Router files manually, which would break the preview server and container runner.
- **Single Typed Configuration Module**:
  - *Chosen Approach*: Store all designs, demo links/content, packages, prices, steps, FAQ copy, delivery rules, and refund wording in one strongly typed configuration module, while WhatsApp number, Instagram URL, and database path live strictly in `.env`.
  - *Why*: Updating a price, swapping a demo URL, or adding a fourth design takes one localized edit with compile-time type safety.
- **Server-Authoritative Order Persistence**:
  - *Chosen Approach*: Local SQLite database via `better-sqlite3` with an atomic table storing `request_number`, `status` (always forced to `"New"` server-side), form fields, and timestamps.
  - *Why*: Satisfies the requirement for no cloud database, no email service, and no payment integration—and guarantees the UI never reports success if writing fails.

## 4. Technical Architecture & Data Strategy

```
┌──────────────────────────────────────────────────────────────────────┐
│                         Browser (390px → 1440px)                     │
│  ┌────────────────────┐  ┌─────────────────────┐  ┌───────────────┐  │
│  │ Envelope Opening   │  │ Design Collection   │  │ Full Funnel   │  │
│  │ (GSAP + Skip CTA)  │→ │ & Interactive Demos │→ │ (Milestone 2) │  │
│  └────────────────────┘  └─────────────────────┘  └───────┬───────┘  │
│           ↑                        │                      │          │
│     Typed Studio Config     Prefill Design/Pkg      POST /api/orders │
└───────────────────────────────────────────────────────────┼──────────┘
                                                            ▼
┌──────────────────────────────────────────────────────────────────────┐
│                     Node + Express Server (port 3000)                │
│  ┌───────────────────┐  ┌───────────────────┐  ┌──────────────────┐  │
│  │ Public Config API │  │ Security Guards   │  │ Order Validation │  │
│  │ GET /api/config   │  │ Rate Limit +      │→ │ Zod Schema +     │  │
│  │ (WA/IG safe links)│  │ Honeypot Check    │  │ Force status=New │  │
│  └───────────────────┘  └───────────────────┘  └────────┬─────────┘  │
│                                                         ▼            │
│                                            ┌──────────────────────┐  │
│                                            │ SQLite Database      │  │
│                                            │ (better-sqlite3)     │  │
│                                            │ DATABASE_PATH (.env) │  │
│                                            └──────────────────────┘  │
└──────────────────────────────────────────────────────────────────────┘
```

### Data Model (SQLite `orders` table — Milestone 2)

- `id` (integer primary key, autoincrement)
- `request_number` (text unique, e.g. `VV-2026-0001` generated server-side)
- `status` (text, always initialized as `'New'`)
- `name` (text, required, trimmed)
- `whatsapp` (text, required, validated international format with country code)
- `email` (text, nullable, validated when present)
- `wedding_date` (text, required, ISO `YYYY-MM-DD`)
- `package_id` (text, required, validated against config allowlist)
- `design_id` (text, required, validated against config allowlist)
- `message` (text, nullable, length-capped)
- `created_at` (text, UTC ISO timestamp)

### Interactive Component & State Mapping

- **Envelope State**: Controls `sealed` → `opening` → `open` states via GSAP timeline, immediately jumping to `open` when *"Skip to collection"* is clicked or reduced motion is preferred. Scroll position unlocks cleanly after opening.
- **Collection & Live Demo Viewer**: Reads suite metadata from the single typed config module. Clicking *"Open live demo"* mounts an interactive modal/view simulating that design's invitation (with Escape-key close and focus restoration). Clicking *"Order this design"* updates the selected `{ packageId, designId }` state and smoothly scrolls to the order form.
- **Order Form Submission Flow (Milestone 2)**: Disables submit while in flight to prevent double submission, sends JSON including a visually hidden honeypot field, handles HTTP 400 field errors, HTTP 429 rate-limit messages, and HTTP 500 save failures gracefully. On HTTP 201 confirmation only, renders the returned `request_number` alongside a prefilled `https://wa.me/...` button built from the server-provided WhatsApp number.

### Security & Reliability Safeguards

- **Parameterized SQL & Server Validation**: Every order insert uses `better-sqlite3` prepared statements after strict Zod schema validation, ensuring package and design IDs exist in the typed config and forcing `status = "New"` on the server.
- **Spam & Abuse Protection**: Hidden honeypot field silently rejects bot submissions without leaking internals, paired with an IP-based sliding-window rate limiter on order submissions.
- **Environment Boundary**: WhatsApp number, Instagram link, and `DATABASE_PATH` stay in server environment configuration (`.env` / `.env.example`) and safe public links are sanitized before constructing `wa.me` or external `https://` URLs. No secrets or database paths are exposed to the browser bundle.
