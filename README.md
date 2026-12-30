# EMBASSI — Real Estate Sales Marketplace

A mobile-friendly, editorial e-commerce real estate marketplace built with **Next.js (App Router, TypeScript)** and **Vanilla CSS Design Tokens** — zero clutter, zero AI slop, photography-first clarity.

---

## How EMBASSI Works

1. **Public Storefront (`/`, `/properties`, `/properties/[slug]`):**
   - Visitors browse **live** properties for sale (Houses, Living Apartments, Land & Plots, Commercial, Mixed-Use) with crisp `4:3` photos, tabular prices, URL-synced filters, Grid/Map toggle, Wishlist (`/saved`), and Side-by-Side Compare (`/compare`).
   - Property Detail Pages include an asymmetric 5-photo mosaic, fullscreen **up to 20-photo lightbox**, lazy privacy-enhanced **YouTube video tour player**, specs, title document details, mortgage estimator, WhatsApp deep link, phone reveal, and inspection booking.
   - **No Admin, Dashboard, or Login links are exposed anywhere on the public storefront.**

2. **Account-Free Property Submission Form (`/list-property`):**
   - Anyone wanting to list a property simply clicks **List Property** — **no account, no sign-up, no OTP required**.
   - They enter their **Full Name, Company/Agency (optional), Email, Phone/WhatsApp, Role**, full property details (category-aware specs for Land, Houses, Apartments, Commercial), up to **20 photos** (mobile camera/gallery friendly, compressed client-side), and an optional **YouTube video link**.
   - Upon clicking **Submit Property**, they receive a confirmation screen with a **Tracking Reference (`#EMxxxx`)**. The property does **NOT** go live automatically — it lands straight in the private Admin inbox.

3. **Private Hidden Admin Backend (`/embassi-hq`):**
   - Separate, password-protected command center backed by `/api/admin-auth` (HttpOnly signed session cookie).
   - **Default Local Credentials** *(override immediately in Vercel Environment Variables via `.env.example`)*:
     - Email: `admin@embassi.ng`
     - Password: `Change via EMBASSI_ADMIN_PASSWORD` *(local fallback: `EmbassiHQ2026!`)*
   - Inside `/embassi-hq` you get:
     - **Live Notification Bell & Alert Banner** whenever a new property submission arrives (instant cross-tab sync in demo mode).
     - **Submissions Inbox:** Review full contact details, all photos (lightbox), YouTube video tour, one-click **Call / WhatsApp / Email** buttons, internal **Query / Notes** log, `Mark Contacted`, `Needs Info`, `Edit`, **`Push to Live Listing`** (the **only** way a listing goes public!), `Reject`, and `Delete`.
     - **Manage All Listings:** Global search/query bar, `Edit/Update`, **`Hide / Delist`** (pulls off public site instantly), `Push Live`, `Mark Sold`, `Verification Badge` control (`None` / `Verified` / `Verified Title`), and `Delete Permanently`.
     - **Buyer Inquiries, Fraud Reports & Audit Log.**

---

## Local Setup

```bash
npm install
npm run dev
```

- Public site: `http://localhost:3000`
- Submission form: `http://localhost:3000/list-property`
- Hidden Admin Backend: `http://localhost:3000/embassi-hq`

## Push to GitHub & Deploy on Vercel

```bash
git add .
git commit -m "feat: EMBASSI marketplace with no-account submissions and private /embassi-hq backend"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/embassi.git
git push -u origin main
```

1. Go to [vercel.com/new](https://vercel.com/new) and import your `embassi` repo.
2. Add environment variables from [`.env.example`](./.env.example): `EMBASSI_ADMIN_EMAIL`, `EMBASSI_ADMIN_PASSWORD`, `EMBASSI_SESSION_SECRET`.
3. Click **Deploy**.

> **Note for Multi-Device Production Persistence:** This build persists data in browser `localStorage` (with cross-tab sync) so you can deploy and test instantly with zero database setup. When going live for real owners on separate phones to submit directly to your admin phone, wire `src/lib/store.tsx` to PostgreSQL/Supabase using [`docs/DATABASE_SCHEMA.sql`](./docs/DATABASE_SCHEMA.sql) and S3/R2 storage for photos.

---

## Included Documentation
- [`docs/PRD.md`](./docs/PRD.md) — Full Product Requirements Document
- [`docs/MODULES.md`](./docs/MODULES.md) — 50-module architecture breakdown
- [`docs/DATABASE_SCHEMA.sql`](./docs/DATABASE_SCHEMA.sql) — Production PostgreSQL DDL
- [`docs/mockups/`](./docs/mockups/) — Reference UI mockups
