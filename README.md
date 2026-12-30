# EMBASSI — Real Estate Sales Marketplace

An editorial, e-commerce-style real estate marketplace built with **Next.js (App Router, TypeScript)** and **Vanilla CSS Design Tokens** — zero purple gradients, zero clutter, photography-first clarity.

List and discover **land, houses, duplexes, living apartments, commercial plazas, and mixed-use properties** for sale, complete with:
- **Up to 20 high-resolution photos per listing** (drag-and-drop uploader, client-side WebP compression, SHA-256 duplicate blocking, reorder/cover selection, room tags, captions, asymmetric mosaic & fullscreen cinema lightbox).
- **YouTube Video Walkthrough Tours** (strict allowlist URL parser for `watch?v=`, `youtu.be/`, `shorts/`, oEmbed metadata verification, and fast privacy-enhanced `youtube-nocookie.com` facade player).
- **50 discrete, cleanly structured modules** documented in [`docs/MODULES.md`](./docs/MODULES.md) and interactively browsable live at `/modules`.
- **Zero required env vars to boot on Vercel** — ships with realistic seeded Nigerian real estate inventory, verified agent profiles, inquiries, reports, KYC, and persistent `localStorage` state so every single workflow works immediately.

---

## Quick Start (Local)

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Demo Roles
Click **Agent** / **Sign in** in the top bar (or visit `/admin` / `/dashboard/listings`) to switch instantly between:
- **Verified Agent** (`Tunde Alabi`) — manage listings, upload up to 20 photos, attach YouTube video tours, respond to leads.
- **Buyer / Owner** (`Ngozi Eze`) — browse, save, compare up to 4 properties, schedule inspections, list personal property.
- **Admin Moderator** (`Sadiq Bello`) — approve/reject pending listings, verify seller KYC, triage fraud reports, review audit logs.

---

## Push to GitHub & Deploy on Vercel

```bash
git add .
git commit -m "feat: EMBASSI 50-module real estate marketplace"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/embassi.git
git push -u origin main
```

1. Go to [vercel.com/new](https://vercel.com/new) and import your `embassi` GitHub repository.
2. Vercel automatically detects **Next.js** and `vercel.json`.
3. Click **Deploy** — no environment variables are required for the live interactive build.

---

## Included Project Documentation

| File | Description |
| :--- | :--- |
| [`docs/PRD.md`](./docs/PRD.md) | Full granular Product Requirements Document for **EMBASSI** |
| [`docs/MODULES.md`](./docs/MODULES.md) | Complete 50-module breakdown mapped to exact source file paths |
| [`docs/DATABASE_SCHEMA.sql`](./docs/DATABASE_SCHEMA.sql) | Production PostgreSQL schema with strict `0..20` photo constraint & indexes |
| [`docs/mockups/`](./docs/mockups/) | Editorial reference UI mockups (Browse Grid, PDP, 20-Photo Listing Wizard) |

---

## Swapping in a Live Backend (Optional Next Step)

The client store in [`src/lib/store.tsx`](./src/lib/store.tsx) cleanly isolates all data mutations (`upsertListing`, `updateListingStatus`, `submitInquiry`, `submitReport`, `reviewKyc`). To connect PostgreSQL (Supabase / Neon / RDS) + S3/R2 storage:
1. Run `docs/DATABASE_SCHEMA.sql` against your database.
2. Replace `localStorage` actions in `src/lib/store.tsx` with Next.js Route Handlers (`/api/v1/*`) documented in `docs/PRD.md`.
3. Point `PhotoUploader` (`src/components/media/PhotoUploader.tsx`) to presigned S3/R2/Supabase Storage upload URLs.
