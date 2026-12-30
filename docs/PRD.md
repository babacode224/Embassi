# Product Requirements Document (PRD)
## EMBASSI — Real Estate Sales Marketplace Platform

| Field | Detail |
| :--- | :--- |
| **Document Version** | `1.0.0` (Baseline — Ready for Stakeholder Review & Engineering Estimation) |
| **Status** | Draft — Awaiting Sign-Off |
| **Working Product Name** | **EMBASSI** *(working brand; replaceable prior to launch)* |
| **Document Date** | December 30, 2026 |
| **Primary Market & Defaults** | Nigeria-first (`NGN ₦`, local title documents, WhatsApp-first buyer outreach), architected for multi-currency (`USD`, `GBP`, `EUR`) and multi-country expansion |
| **Platform Scope (MVP)** | Responsive Web Application (Mobile-first PWA-ready) covering Buyer Storefront, Seller/Agent Listing Portal, and Admin Moderation Console |
| **Core Transaction Focus** | Property **For Sale** (Residential Houses, Apartments, Land & Plots, Commercial & Mixed-Use Properties) |

---

## 1. Executive Summary & Product Vision

### 1.1 Vision
Build a trustworthy, visually refined, **e-commerce-grade real estate marketplace** where property owners, agents, and developers can list **any property for sale** — from bare residential or commercial plots of land to self-contained apartments, family houses, duplexes, terraces, and multi-story commercial buildings — and where buyers can discover, inspect visually (up to **20 high-resolution photos** plus an embedded **YouTube video walkthrough**), verify key facts, compare options, and connect directly with verified sellers without wading through cluttered classifieds or low-trust social media feeds.

### 1.2 Product Philosophy
Most property portals fail on two fronts:
1. **Cluttered, low-trust classified UI** that feels like a noisy bulletin board with watermarks, inconsistent data, broken images, and spammy popups — or conversely, generic "AI-slop" templates filled with pointless gradients, glassmorphic cards, and fake analytics.
2. **Incomplete listing media and missing structured details** — buyers cannot actually tell what a property looks like, how big it is, or what title document backs it, forcing endless back-and-forth calls just to filter out irrelevant properties.

EMBASSI treats every property listing like a **high-consideration e-commerce product page**: crisp photography first, structured comparable specifications, effortless YouTube video tours, transparent seller/title verification status, and calm, fast, high-intent inquiry actions.

### 1.3 Goals & Non-Goals (MVP v1.0)

| In Scope (MVP v1.0 — P0) | Out of Scope (Deferred to v1.1+ / v2.0) |
| :--- | :--- |
| Property **For Sale** marketplace across Land, Houses, Apartments, Commercial, Mixed-Use | Short-let / nightly vacation rentals & booking calendar payments |
| Multi-step Seller Listing Wizard with draft autosave | Native in-app video hosting/transcoding (YouTube link embed only in v1) |
| **Up to 20 photos per listing** (client compression, reorder, cover selection, lightbox) | Automated escrow / on-platform full property purchase checkout |
| **YouTube video URL** validation, privacy-enhanced embed & facade thumbnail | 3D Matterport / VR tour viewer |
| E-commerce discovery grid, URL-synced filters, search, sorting, category strip | Live auction / bidding engine |
| Buyer wishlist (Save), Inquiry Form, WhatsApp deep link, Call reveal, Inspection Request | Automated government land-registry API lookup (manual review in v1) |
| Seller/Agent Dashboard, Lead Inbox, Listing Lifecycle Management | Full tenant lease management & rent collection |
| Trust/Verification Badges, Report Listing flow, Admin Moderation Queue | Native iOS/Android App Store binaries (responsive web/PWA first) |

---

## 2. Problem Statement & Target Market

### 2.1 User Pain Points
- **Buyers & Investors:** Waste weeks chasing expired listings, blurry photos, missing prices ("DM for price"), unclear land titles, and unverified middlemen across WhatsApp groups and fragmented classifieds.
- **Property Owners & Agents:** Lack a clean, prestigious storefront to showcase high-value properties with full visual context (20 photos + video tour) and receive structured, serious buyer leads rather than low-intent spam.
- **Developers:** Struggle to present multiple property types (estates, terraces, apartments, plots) under a cohesive brand page with consistent specs and clear documentation metadata.

### 2.2 Regional Grounding (Extensible Architecture)
To feel immediately practical in Nigeria while supporting global markets:
- **Currency default:** `NGN (₦)` with strict integer/minor-unit storage and `tabular-nums` formatting (`₦185,000,000`), plus toggleable display/listing currencies (`USD`, `GBP`, `EUR`).
- **Location hierarchy:** `Country → State/Region → City/LGA → Neighborhood/Estate` (e.g., `Nigeria → Lagos → Eti-Osa → Lekki Phase 1`).
- **Property & Title terminology:** Supports Nigerian real estate standards out of the box (e.g., `Duplex`, `Terrace`, `Semi-Detached`, `Bungalow`, `Self-Contain`, `Boys' Quarters (BQ)`, `Plaza`, `Warehouse`, `Dry Land`, `Plots / Acres / Hectares / sqm`, and title documents such as `Certificate of Occupancy (C of O)`, `Governor's Consent`, `Deed of Assignment`, `Registered Survey Plan`, `Excision / Gazette`, `Freehold / Leasehold`).
- **Contact channels:** First-class **WhatsApp deep link** (`wa.me` with pre-filled listing reference), **Click-to-Call**, and **In-App Inspection Scheduling**.

---

## 3. Target Users, Personas & Jobs-to-be-Done (JTBD)

| Persona | Profile | Primary Goal (JTBD) | Key Frustration | Critical Features |
| :--- | :--- | :--- | :--- | :--- |
| **Chidi — Residential Buyer** | 30–45, salaried professional or diaspora buyer buying a family home or apartment | Visually evaluate homes remotely with real photos & walkthrough videos before flying or driving to inspect | Bait-and-switch photos, hidden fees, unclear title | 20-photo gallery, YouTube tour, verified badge, price-per-sqm, WhatsApp & inspection booking |
| **Amina — Land & Plot Investor** | 28–55, investor purchasing dry/fenced plots in developing corridors | Quickly compare plot size, zoning, road access, title type, and location authenticity | Incomplete land specs, fake survey claims | Land-specific spec sheet, title filter, perimeter/access photos, neighborhood map |
| **Tunde — Licensed Agent / Realtor** | Manages 15–150 active listings across residential & commercial inventory | Upload listings fast from mobile or desktop, showcase properties professionally, and capture qualified leads | Slow listing forms, poor mobile upload UX, low lead quality | Fast 5-step wizard, batch 20-photo upload, YouTube embed, lead inbox, WhatsApp links, shareable profile |
| **Ngozi — Direct Owner (FSBO)** | Selling 1 personal house, apartment, or plot without hiring an agency | List safely in under 10 minutes without complex jargon or tech friction | Confusing dashboards, spam calls at odd hours | Plain-language wizard, draft autosave, phone masking/click-to-reveal, inquiry notifications |
| **Kemi — Commercial Buyer / SME** | Business owner seeking offices, shops, plazas, or warehouses | Filter strictly by usable floor area, parking, power/security, frontage, and commercial zoning | Residential-only search filters on generic sites | Commercial attributes (floor count, parking bays, power backup, zoning) |
| **Sadiq — Platform Trust Admin** | Operations & moderation specialist | Approve quality listings quickly, stop duplicates/scams, verify KYC docs, resolve reports | Overwhelming queues without media inspection tools | Review queue, side-by-side photo/YouTube check, duplicate alerts, templated rejection reasons |

---

## 4. Property Taxonomy & Dynamic Specification Matrix

A single flat form fails real estate because **land does not have bedrooms** and **commercial plazas have zoning, floor plates, and parking bays**. The platform uses a **2-level taxonomy (`Category → Subtype`)** that dynamically switches form fields, card metadata, and filter facets.

### 4.1 Category & Subtype Hierarchy

| Top-Level Category | Subtypes (MVP) |
| :--- | :--- |
| **Houses** | Detached Duplex, Semi-Detached Duplex, Terrace Duplex, Bungalow, Detached House, Mansion / Villa, Townhouse, Block of Flats (Whole Building), Maisonette |
| **Living Apartments** | 1-Bedroom Apartment/Flat, 2-Bedroom Apartment, 3-Bedroom Apartment, 4+ Bedroom Apartment, Studio / Self-Contain, Penthouse, Loft, Mini-Flat |
| **Land & Plots** | Residential Plot, Commercial Plot, Mixed-Use Plot, Industrial Land, Agricultural / Farm Land, Waterfront Land, Estate Plot (Gated), Corner Piece |
| **Commercial Properties** | Office Space / Floor, Commercial Plaza / Mall, Retail Shop / Showroom, Warehouse / Factory, Hotel / Guest House, Event Center, School / Hospital Building, Petrol / Service Station |
| **Mixed-Use & Specialty** | Residential + Commercial Building, Uncompleted Building / Shell, Short-Let Ready Investment Building, Joint Venture (JV) Eligible Property |

### 4.2 Dynamic Attribute Matrix (`R` = Required to Publish, `O` = Optional, `—` = Hidden)

| Field / Attribute | Houses | Living Apartments | Land & Plots | Commercial | Mixed-Use |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Title (10–90 chars) | R | R | R | R | R |
| Sale Price + Currency | R | R | R | R | R |
| Price Negotiable Toggle | O | O | O | O | O |
| Location (State, City/LGA, Area, Optional Street) | R | R | R | R | R |
| Description (50–5,000 chars) | R | R | R | R | R |
| Photos (Min 3, **Max 20**) | R | R | R | R | R |
| YouTube Video Tour URL | O | O | O | O | O |
| Title Document Type | R | R | R | R | R |
| Bedrooms | R | R | — | — | O |
| Bathrooms / Toilets | R | R | — | R (Toilets/Washrooms) | O |
| Parking Spaces | O | O | — | R | O |
| Built / Floor Area (`sqm` or `sqft`) | O | R | — | R | R |
| Land Area + Unit (`sqm`, `plot`, `acre`, `hectare`) | R | — | R | O | R |
| Plot Count / Dimensions (e.g., `600 sqm`, `15m × 40m`) | O | — | R | — | O |
| Topography / Land Condition (`Dry`, `Sandfilled`, `Swampy`, `Fenced`, `Gated`) | — | — | R | — | — |
| Floor Level / Total Floors | O | R | — | R | R |
| Building Condition (`New Build`, `Fairly Used`, `Renovated`, `Uncompleted/Shell`, `Off-Plan`) | R | R | — | R | R |
| Furnishing Status (`Unfurnished`, `Semi-Furnished`, `Furnished`) | O | O | — | O | O |
| Boys' Quarters (BQ) / Staff Room | O | O | — | — | O |
| Year Built / Completion Year | O | O | — | O | O |
| Service Charge (Optional annual note) | O | O | O (Estate levy) | O | O |
| Zoning / Permitted Use | — | — | O | R | R |
| Power / Road / Drainage / Amenities Checklist | O | O | O | O | O |

### 4.3 Standard Title Document Options
`Certificate of Occupancy (C of O)` · `Governor's Consent` · `Deed of Assignment` · `Registered Survey Plan` · `Gazette / Excision` · `Letter of Allocation` · `Freehold Title` · `Leasehold Title` · `Pending / In Processing` · `Other (specify)`

---

## 5. UI/UX Design System & "Anti-Slop" Design Specification

> **Design Principle:** *Editorial Architectural Clarity.* EMBASSI should look like a printed architectural monograph fused with the conversion discipline of modern e-commerce (think *Airbnb's spatial clarity* + *Kinfolk's calm neutrality* + *Rightmove's structured utility*). Photography and price/fact legibility do 90% of the visual work.

### 5.1 Reference UI Mockups

````carousel
![EMBASSI Marketplace Browse & Search Grid — Warm linen canvas, crisp 4:3 photography, tabular pricing, single deep forest accent, zero clutter](/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/f60a3452-2a0d-4073-80cd-04aeb43c93ef/marketplace_browse_ui_1798634379378.jpg)
*Figure 1 — Marketplace Discovery Grid (Desktop). Note: Production strictly enforces the **20-photo hard cap** per listing (every badge reads `≤ 20 photos`; any sample mock card exceeding 20 is illustrative only).*
<!-- slide -->
![EMBASSI Property Detail Page — Asymmetric 5-photo mosaic, Show all 20 photos trigger, YouTube video tour section, structured key facts, sticky verified inquiry card](/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/f60a3452-2a0d-4073-80cd-04aeb43c93ef/property_detail_ui_1798634387987.jpg)
*Figure 2 — Property Detail Page (PDP) with asymmetric 5-photo mosaic, `Show all 20 photos` gallery trigger, YouTube video tour player, key facts strip, and sticky seller contact card.*
<!-- slide -->
![EMBASSI Seller Listing Wizard — Step 3 Photos & Video with 20-photo drag-and-drop uploader, cover badge, reorder handles, and live YouTube URL preview](/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/f60a3452-2a0d-4073-80cd-04aeb43c93ef/listing_wizard_ui_1798634415249.jpg)
*Figure 3 — Multi-Step Seller Listing Wizard (Step 3: Photos & Video) showing the 20-photo quota tracker, cover photo designation, drag handles, and validated YouTube preview card.*
````

### 5.2 Explicit Anti-Slop Design Manifesto

| ❌ Explicitly Forbidden ("AI Slop" Anti-Patterns) | ✅ Required EMBASSI Standard |
| :--- | :--- |
| Purple, indigo, or neon cyan-to-pink gradients anywhere | Warm off-white linen background (`#FAFAF8`), charcoal ink (`#141413`), **one** restrained brand accent (`#1B4332` Deep Forest) |
| Frosted glassmorphism blur cards floating over random blobs | Solid `#FFFFFF` cards separated by crisp `1px solid #E5E2DA` hairline borders |
| Oversized drop shadows (`shadow-2xl`) and bouncy hover animations | Flat-first hierarchy; subtle hover border shift (`#C9C4B8`) + `1.02` image zoom at `250ms ease-out` |
| Rainbow pill soup (5+ colored tags stacked over property photos) | Maximum **1** quiet media-count chip top-left (`18 photos · Video`) and **1** bookmark icon top-right; zero clutter covering photos |
| Dark-mode crypto/SaaS dashboards or fake glowing charts | Bright, daylight-legible editorial UI tailored for browsing property photos accurately |
| Center-aligned vague hero banners ("Revolutionizing Real Estate with AI") | Compact left-aligned functional header + immediate single-row search bar; **listings visible above the fold** on desktop |
| Fake placeholder prices ("Contact Us" spamming the grid) | Mandatory numeric asking price on every published listing, aligned using `font-variant-numeric: tabular-nums` |
| Giant rounded corners (`rounded-3xl`) everywhere | Architectural restraint: `6px` inputs/buttons, `8px` cards/photos, `4px` inner mosaic gaps, `9999px` only on tiny chips/avatars |

### 5.3 Color System & Design Tokens

```css
:root {
  /* Surfaces */
  --bg-canvas:        #FAFAF8; /* Primary page background — warm linen */
  --bg-surface:       #FFFFFF; /* Cards, modals, drawers, sticky inquiry box */
  --bg-subtle:        #F3F1EC; /* Filter hover, image skeleton, table headers */
  --bg-inverse:       #141413; /* Primary CTA buttons, cover badge, tooltips */

  /* Borders & Dividers */
  --border-hairline:  #E5E2DA; /* Standard 1px card/section separator */
  --border-strong:    #C9C4B8; /* Hover/focus neutral border */

  /* Typography */
  --text-primary:     #141413; /* Contrast on #FAFAF8: 17.8:1 (AAA) */
  --text-secondary:   #57534E; /* Contrast on #FAFAF8: 7.2:1 (AAA) */
  --text-muted:       #78716C; /* Contrast on #FFFFFF: 4.9:1 (AA) */
  --text-on-dark:     #FAFAF8;

  /* Single Brand Accent — Deep Forest */
  --accent-primary:   #1B4332; /* Primary search/action/active indicator */
  --accent-hover:     #143326;
  --accent-tint:      #ECF3EF; /* Subtle verified / active filter fill */

  /* Semantic Status (Used sparingly — text + subtle tint only) */
  --status-verified:  #1B4332; /* Verified badge */
  --status-warning:   #9A5B13; /* Under Offer / Pending Review */
  --status-warning-bg:#FDF3E7;
  --status-danger:    #B42318; /* Rejected / Error / Destructive */
  --status-danger-bg: #FEF3F2;
  --status-sold:      #44403C; /* Sold overlay badge */
}
```

### 5.4 Typography Scale
- **Display / Brand / Editorial Headings:** `Newsreader` or `Instrument Serif` (fallback: `Georgia, serif`) — tight tracking (`-0.02em`), crisp editorial authority.
- **UI Body, Navigation, Specs, Forms, Prices:** `Plus Jakarta Sans` or `Inter` (fallback: `system-ui, sans-serif`) — high legibility, clean numerals.
- **Tabular Figures Rule:** All prices, square-meter counts, bedroom/bath values, photo indices (`3 / 20`), and table stats **must** use `font-variant-numeric: tabular-nums`.

| Role | Font Family | Desktop Size / Line Height | Mobile Size / Line Height | Weight |
| :--- | :--- | :--- | :--- | :--- |
| Brand Wordmark | Serif | `22px / 24px` | `20px / 22px` | `600` |
| Page Hero H1 | Serif | `40px / 46px` | `28px / 34px` | `500` |
| PDP Property Title | Serif | `32px / 38px` | `24px / 30px` | `500` |
| Section H2 | Sans | `20px / 28px` | `18px / 24px` | `600` |
| Card Price | Sans (tabular) | `18px / 24px` | `17px / 22px` | `700` |
| PDP Price | Sans (tabular) | `26px / 32px` | `22px / 28px` | `700` |
| Card Title / Body | Sans | `15px / 22px` | `15px / 22px` | `500` / `400` |
| Specs / Meta / Labels | Sans | `13px / 18px` | `13px / 18px` | `500` |
| Micro Badges | Sans | `12px / 16px` | `12px / 16px` | `500` |

### 5.5 Grid, Spacing & Breakpoints
- **Base spacing unit:** `4px` (`4, 8, 12, 16, 20, 24, 32, 48, 64, 96`).
- **Max container width:** `1320px` (browse/home), `1200px` (PDP), `880px` (listing wizard).
- **Horizontal page padding:** `16px` (mobile), `24px` (tablet), `32px` (desktop).

| Breakpoint | Viewport | Property Grid Columns | Filter Layout | PDP Gallery & Contact |
| :--- | :--- | :--- | :--- | :--- |
| **Mobile** | `360px – 767px` | `1` column | Sticky compact search bar + full-screen Filter Sheet | Swipeable full-bleed carousel (`1 / 20`) + sticky bottom bar (`Call` / `WhatsApp` / `Inspect`) |
| **Tablet** | `768px – 1023px` | `2` columns | Inline search + drawer for advanced filters | 1 hero + 2 side photos + stacked inquiry card |
| **Desktop** | `1024px – 1439px` | `3` columns | Single-row bordered search + horizontal category strip + `Filters` popover | Asymmetric 5-photo mosaic (60/40) + 65/35 sticky right inquiry column |
| **Wide** | `≥ 1440px` | `3` or `4` columns (cap 4) | Same, centered within `1320px` container | Same, generous linen margin |

### 5.6 Core Component Anatomy
1. **Property Listing Card (`4:3` photo aspect ratio — enforced via `object-fit: cover`):**
   - **Image container:** `rounded-[8px]`, subtle hover scale `1.02` (`250ms ease-out`).
     - Top-left: single translucent-white solid chip (`#FFFFFF/92%`, charcoal text): `18 photos` or `12 photos · Video` (play icon shown **only** when valid YouTube URL exists).
     - Top-right: crisp `36×36px` circular save/heart button (`aria-label="Save property"`).
     - Bottom-left (optional, status only): `Under Offer` or `Sold` muted badge when applicable.
   - **Body (no cramped box shadows, clean padding `14px 16px`):**
     - Row 1: Bold Price (`₦185,000,000`) + optional tiny muted pill (`Negotiable`).
     - Row 2: Concise Title (max 1 line, truncated with ellipsis).
     - Row 3: Location (`Lekki Phase 1, Lagos`).
     - Row 4 (category-aware single line): e.g. Houses → `4 bed · 4 bath · 450 sqm` | Land → `1,000 sqm · C of O · Dry Land` | Commercial → `Office · 1,200 sqm · 14 parking`. Right-aligned: subtle `✓ Verified` indicator (only for verified listings).
2. **PDP Gallery Mosaic & Fullscreen Lightbox:**
   - Desktop renders 1 primary hero image (cover photo) on the left + 4 thumbnails on the right (2×2 grid) with `8px` gaps. If fewer than 5 photos (min 3), adapts cleanly to 1+2 split layout (never shows blank broken boxes).
   - Bottom-right overlay controls: `Show all [N] photos` button + `Video Tour (YouTube)` button (rendered only when listing has a video).
   - Lightbox: Pure charcoal background (`#0E0E0D`), top bar showing index (`4 / 20`), room caption, `Download/Share` disabled for scraping protection, `Close (Esc)`. Supports keyboard arrows (`←` / `→`), touch swipe, pinch/click zoom (`1x ↔ 2x`), and a horizontal thumbnail scrubber strip.
3. **YouTube Video Facade Player:**
   - Renders a lightweight `16:9` poster card using the YouTube `hqdefault`/`maxresdefault` thumbnail (or seller cover photo fallback) with a crisp white play button overlay and video title + duration caption.
   - Clicking play mounts the privacy-enhanced `<iframe>` (`https://www.youtube-nocookie.com/embed/{VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`) — **zero YouTube tracking scripts or heavy iframe JS loaded on initial page paint**.
4. **Loading, Empty & Error States:**
   - Loading: Warm stone pulse skeletons (`#F3F1EC` → `#EAE7DF`) matching exact card aspect ratios so layout shift (`CLS`) stays `< 0.02`.
   - Empty search results: Helpful copy ("No properties match all 6 filters"), exact active filter chips to remove one-by-one, `Clear all filters` button, and optional "Broaden to neighboring areas" suggestion.

---

## 6. Information Architecture & Sitemap

```mermaid
flowchart TD
    Home["/ (Marketplace Home & Discovery)"]
    Browse["/properties (Filtered Search & Category Views)"]
    PDP["/properties/[slug]-[shortId] (Property Detail Page)"]
    Agents["/agents & /agents/[slug] (Verified Seller / Agency Profile)"]
    Auth["/login · /signup · /verify"]
    
    subgraph Seller["Seller / Agent Portal"]
        Wizard["/list-property (5-Step Wizard + Autosave)"]
        MyListings["/dashboard/listings"]
        Leads["/dashboard/inquiries"]
        Profile["/dashboard/settings & KYC"]
    end

    subgraph Buyer["Buyer Account"]
        Saved["/saved (Wishlist)"]
        MyInq["/inquiries (Sent Inquiries & Inspections)"]
    end

    subgraph Admin["Admin & Trust Console"]
        ModQueue["/admin/moderation"]
        UsersKYC["/admin/verification"]
        Reports["/admin/reports"]
        Taxonomy["/admin/taxonomy"]
    end

    Home --> Browse
    Home --> PDP
    Browse --> PDP
    PDP --> Agents
    Home --> Wizard
    Auth --> Seller
    Auth --> Buyer
    Auth --> Admin
```

### Key URL Slug & SEO Convention
- Category landing pages: `/properties/houses`, `/properties/apartments`, `/properties/land`, `/properties/commercial`
- City/State landing pages: `/properties/lagos`, `/properties/lagos/lekki-phase-1`, `/properties/abuja/katampe`
- Property Detail Page (canonical, collision-proof): `/properties/4-bed-contemporary-duplex-lekki-phase-1-em8492` (changing the title updates the slug with automatic `301` redirect using immutable `short_id`).

---

## 7. Core User Flows

### 7.1 Seller Listing Flow (Including 20-Photo & YouTube Pipeline)

```mermaid
flowchart LR
    A["Click 'List a Property'"] --> B{"Authenticated?"}
    B -- No --> C["Sign In / Sign Up (Email or Phone OTP)"]
    C --> D["Step 1: Category, Subtype, Title & Location"]
    B -- Yes --> D
    D --> E["Step 2: Dynamic Specs, Amenities & Title Doc"]
    E --> F["Step 3: Upload 3–20 Photos + Reorder/Cover + Optional YouTube URL"]
    F --> G["Step 4: Price, Negotiable Flag & Contact Preferences"]
    G --> H["Step 5: Review Preview Card & Confirm Ownership Declaration"]
    H --> I["Submit for Review"]
    I --> J{"Admin Moderation"}
    J -- Approve --> K["Status: ACTIVE (Publicly Live)"]
    J -- Needs Changes --> L["Status: CHANGES_REQUESTED (Email/In-App Feedback)"]
    J -- Reject --> M["Status: REJECTED (With Reason Code)"]
    L --> F
```

### 7.2 Buyer Discovery-to-Inspection Flow

```mermaid
sequenceDiagram
    actor Buyer
    participant Web as EMBASSI Web App
    participant API as Backend API
    participant Seller

    Buyer->>Web: Filter (Lagos, Duplex, ₦100M–₦300M, Video Tour)
    Web->>API: GET /api/v1/listings?...
    API-->>Web: Paginated cards (cover URL, photo_count ≤ 20, has_video, price)
    Buyer->>Web: Click property card
    Web->>API: GET /api/v1/listings/{shortId}
    API-->>Web: Full specs, up to 20 ordered photos, YouTube metadata, seller badge
    Buyer->>Web: Open Lightbox (swipe 1..20) & play YouTube Video Tour
    Buyer->>Web: Submit "Schedule Inspection" (Date, Time, Phone, Note)
    Web->>API: POST /api/v1/listings/{id}/inquiries
    API-->>Seller: Email + In-App Lead Notification (Optional WhatsApp alert P1)
    API-->>Web: Confirmation + optional direct WhatsApp deep link
```

---

## 8. Granular Functional Requirements

Priority Legend: **P0** = Launch Blocker (MVP) · **P1** = Fast-Follow (30–60 days post-MVP) · **P2** = Scale / Future.

### 8.1 Authentication, Roles & Profiles (`FR-AUTH`)

| ID | Priority | Requirement | Acceptance Criteria / Business Rules |
| :--- | :---: | :--- | :--- |
| `FR-AUTH-01` | P0 | Multi-method registration & sign-in | Supports Email + Password (Argon2id/bcrypt), Google OAuth, and Phone verification (SMS OTP). Anyone can browse/search publicly without signing in. |
| `FR-AUTH-02` | P0 | Flexible single-account role model | Every user starts with `BUYER` access. Listing a property automatically unlocks `SELLER` mode (selecting `Individual Owner`, `Licensed Agent`, or `Developer / Company`). No separate account required. |
| `FR-AUTH-03` | P0 | Seller profile & agency page | Displays full name, optional agency name & logo, avatar, bio, city of operation, join date, verification tier, active listings count, and public response-time metric. |
| `FR-AUTH-04` | P0 | Phone & email verification gate | Seller **must** verify email **and** phone number via OTP before submitting their first listing for moderation. |
| `FR-AUTH-05` | P1 | Seller Identity KYC submission | Sellers can upload Government ID (NIN slip, Passport, Driver's License) + optional agency registration (CAC) into private encrypted storage (never publicly accessible) to earn `Verified Identity` badge. |
| `FR-AUTH-06` | P0 | Session & RBAC security | HttpOnly, Secure, SameSite=Lax JWT/session cookies; password reset with single-use 30-min token; role checks enforced server-side on every endpoint. |

---

### 8.2 Listing Lifecycle & Multi-Step Creation Wizard (`FR-LIST`)

| ID | Priority | Requirement | Acceptance Criteria / Business Rules |
| :--- | :---: | :--- | :--- |
| `FR-LIST-01` | P0 | 5-step guided wizard with draft autosave | Steps: (1) Basics & Location, (2) Specs & Title Doc, (3) Photos & Video, (4) Pricing & Contact, (5) Review & Publish. Autosaves to backend every `15s` on change and on step transition; user can resume drafts later from `/dashboard/listings`. |
| `FR-LIST-02` | P0 | Listing state machine | Valid states: `DRAFT`, `PENDING_REVIEW`, `ACTIVE`, `CHANGES_REQUESTED`, `UNDER_OFFER`, `SOLD`, `REJECTED`, `ARCHIVED`, `EXPIRED`. Only `ACTIVE` and `UNDER_OFFER` appear in public search; `SOLD` remains viewable via direct URL (SEO value) with prominent `SOLD` banner and disabled inquiry button. |
| `FR-LIST-03` | P0 | Ownership & accuracy declaration | Before submitting, seller must check: *"I confirm I am the owner or authorized representative for this property and all details, prices, and media are accurate."* Timestamped and logged. |
| `FR-LIST-04` | P0 | Editing live listings | Minor edits (description typo, reordering photos, adding up to 20 photos, marking Under Offer/Sold) go live immediately for trusted sellers. Material edits (changing **price by > 25%**, **category**, **location**, **title doc**, or **replacing > 50% of photos**) re-queue status to `PENDING_REVIEW` while optionally keeping previous approved version live (P1). |
| `FR-LIST-05` | P0 | Duplicate & stale listing control | Warn seller if title/location/price closely matches an existing active listing in their account. Active listings auto-prompt seller every `60 days`: *"Is this property still available?"* (auto-pauses after `75 days` with no response). |

---

### 8.3 Photo Upload, Validation & 20-Picture Gallery Engine (`FR-MEDIA-IMG`)

> **Core Requirement:** Every listing supports **many pictures up to a strict maximum of 20 photos**. Minimum **3 photos** required to publish (allows 1 exterior/overview + 2 angles/interiors or boundary shots for land).

| ID | Priority | Requirement | Acceptance Criteria / Business Rules |
| :--- | :---: | :--- | :--- |
| `FR-IMG-01` | P0 | Strict photo quota (`3 ≤ count ≤ 20`) | UI counter displays `X of 20 photos`. If user drags/selects 25 files when 5 exist, accept the first `15` up to `20` and display a clear inline toast: *"Maximum 20 photos per listing. 10 extra photos were skipped."* Enforced server-side via DB transaction/lock (`422 LIMIT_EXCEEDED`). |
| `FR-IMG-02` | P0 | Supported formats & magic-byte check | Accept `JPEG/JPG`, `PNG`, `WebP`, and `HEIC/HEIF` (common on iPhones — auto-transcoded to WebP/JPEG). Server validates actual binary magic bytes, not file extension alone. Reject SVG, GIF, PDF, BMP, executable payloads. |
| `FR-IMG-03` | P0 | Resolution & file size limits | Source file max: **10 MB per image**. Minimum dimensions: **800 × 600 px** (landscape) or **600 × 800 px** (portrait) to prevent blurry thumbnails. Maximum input: `8000 × 8000 px`. Warning banner if aspect ratio is extremely skewed (`> 3:1` panorama). |
| `FR-IMG-04` | P0 | Direct-to-object-storage upload pipeline | Client requests short-lived presigned upload URLs from API → uploads directly to S3/GCS/R2 compatible bucket in parallel batches of `3` (prevents timeouts on slower mobile networks). Shows per-tile progress bar, retry button on failure, and cancel control. |
| `FR-IMG-05` | P0 | Automatic processing & derivatives | Server/worker automatically: (1) auto-rotates via EXIF Orientation, (2) **strips GPS & sensitive camera EXIF metadata** for seller privacy, (3) converts to optimized `WebP` (with JPEG fallback) in 3 sizes: `thumb` (`400px` wide), `card` (`800px` wide), `full` (`1920px` max wide) at quality `82`. |
| `FR-IMG-06` | P0 | Cover photo & drag-to-reorder | First image (`display_order = 0`) is automatically marked **Cover**. Sellers can drag-and-drop reorder tiles (desktop pointer + mobile touch/arrow buttons for accessibility) and click *"Set as cover"* on any photo. Order persists immediately. |
| `FR-IMG-07` | P0 | Optional room/area caption & tag | Clicking a photo thumbnail opens an optional caption popover: short tag (`Exterior`, `Living Room`, `Kitchen`, `Master Bedroom`, `Bathroom`, `Compound`, `Road Access`, `Survey / Boundary`, `Floor Plan`, `Amenities`) + free-text caption (max 80 chars). Displayed subtly in PDP lightbox. |
| `FR-IMG-08` | P0 | Duplicate image detection | Compute SHA-256 hash per uploaded binary. If exact duplicate is already attached to the same listing, block upload gracefully (*"This photo is already in your gallery"*). Store perceptual hash (`pHash`) to flag cross-account stolen-photo duplicates for Admin review (P1). |
| `FR-IMG-09` | P0 | Safe deletion & minimum floor | Clicking `X` removes photo immediately with `Undo` toast (`5s`). If deleting a photo on a **published** listing would drop it below `3` photos, block with clear guidance (*"Published listings require at least 3 photos. Add a replacement photo first or move this listing to Draft."*). |
| `FR-IMG-10` | P1 | Clean non-intrusive watermark option | Optional toggle for sellers to prevent theft: subtle bottom-right text watermark (`embassi.com` + tiny alpha 35%), never across the center of the photo. |

---

### 8.4 YouTube Video Link & Embed Pipeline (`FR-MEDIA-VID`)

> **Core Requirement:** Sellers can add a **YouTube video link** showcasing a full walkthrough, drone flyover, or neighborhood tour.

| ID | Priority | Requirement | Acceptance Criteria / Business Rules |
| :--- | :---: | :--- | :--- |
| `FR-VID-01` | P0 | Strict YouTube URL parser & allowlist | Accepts only official YouTube video URLs matching these formats:<br>• `https://www.youtube.com/watch?v=VIDEO_ID` (with extra params like `&t=12s` ignored/optionally preserved)<br>• `https://youtu.be/VIDEO_ID`<br>• `https://youtube.com/shorts/VIDEO_ID`<br>• `https://m.youtube.com/watch?v=VIDEO_ID`<br>• `https://www.youtube.com/embed/VIDEO_ID`<br>Rejects playlists without video ID, channel URLs, TikTok/Vimeo/raw `.mp4` links, and non-HTTPS schemes with clear inline message: *"Please paste a valid YouTube video link (e.g., https://youtu.be/abc123XYZ00)."* |
| `FR-VID-02` | P0 | Video ID extraction & canonicalization | Extracts exact 11-character alphanumeric/`-`/`_` YouTube `video_id`. Stores canonical `youtube_video_id` and normalized URL (`https://www.youtube.com/watch?v={id}`). Never injects raw user-supplied URLs into `<iframe src>`. |
| `FR-VID-03` | P0 | Real-time metadata & embeddability check | Backend validates via YouTube oEmbed endpoint (`https://www.youtube.com/oembed?url=...&format=json`) — no quota-heavy API key strictly required for MVP. Fetches `title`, `author_name`, and `thumbnail_url` to render the live preview card in the wizard. Detects **Private / Deleted / Unembeddable** videos (`401`/`403`/`404`) and alerts seller immediately. |
| `FR-VID-04` | P0 | Privacy-enhanced lazy facade player | On PDP, render fast poster image + crisp play overlay (`0 KB` YouTube iframe overhead on initial load). Clicking Play swaps to `https://www.youtube-nocookie.com/embed/{id}?autoplay=1&rel=0&playsinline=1` inside a sandboxed `16:9` container (`allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"`). |
| `FR-VID-05` | P0 | Shorts vertical handling | If seller submits a `youtube.com/shorts/{id}` link, preserve clean framing on PDP (`max-width: 400px`, `aspect-ratio: 9/16` centered inside subtle warm-stone frame) so vertical walkthroughs aren't awkwardly letterboxed. |
| `FR-VID-06` | P0 | Removal & post-publish failure fallback | Seller can replace or remove the video link anytime. If a previously valid YouTube video is deleted or made private later, nightly health job (P1) or client `onError` displays a quiet fallback (*"Video walkthrough is currently unavailable on YouTube"*) without breaking the photo gallery or page layout. |
| `FR-VID-07` | P1 | Multiple video links (up to 3) | Support optional additional links (e.g., `Walkthrough`, `Drone / Neighborhood`, `Estate Access Road`) with clear labels. MVP enforces `1` primary video per listing cleanly. |

---

### 8.5 E-Commerce Discovery, Search, Filters & Sorting (`FR-DISC`)

| ID | Priority | Requirement | Acceptance Criteria / Business Rules |
| :--- | :---: | :--- | :--- |
| `FR-DISC-01` | P0 | URL-synced search & filter state | Every filter, sort, search term, and page number is serialized in query parameters (e.g., `/properties?category=houses&state=lagos&area=lekki-phase-1&minPrice=100000000&maxPrice=300000000&beds=4&hasVideo=1&sort=newest`). Sharing or refreshing the URL reproduces identical results. |
| `FR-DISC-02` | P0 | Category icon strip | Single horizontal scrollable strip directly under search bar: `All`, `Houses`, `Apartments`, `Land`, `Commercial`, `Duplexes`, `New Builds`, `Video Tours`. Active tab shows subtle Forest dot/underline. |
| `FR-DISC-03` | P0 | Full-text + location autocomplete | Searches titles, neighborhoods, estates, cities, states, and listing short IDs (e.g., `EM8492`) with typo tolerance (`pg_trgm` / Meilisearch / Typesense). Autocomplete groups results into `Locations` vs `Listings`. |
| `FR-DISC-04` | P0 | Granular filter drawer / modal | Includes: Category & Subtype, State/City/Area, Min/Max Price (smart currency presets), Bedrooms (`Any, 1+..5+`), Bathrooms (`Any, 1+..5+`), Min/Max Size (`sqm` or `plots`), Title Document (`C of O`, `Governor's Consent`, etc.), Condition (`New Build`, `Renovated`, `Off-Plan`, etc.), Toggles (`Has Video Tour`, `Verified Listings Only`, `Negotiable`). Shows live match count on button: `Show 42 properties`. |
| `FR-DISC-05` | P0 | Sorting options | `Newest First` (default), `Price: Low to High`, `Price: High to Low`, `Most Viewed`, `Recently Updated`. |
| `FR-DISC-06` | P0 | Pagination / load pattern | `24` listings per page with crisp numbered pagination (SEO-friendly + preserves scroll context better than infinite scroll for footer access). |
| `FR-DISC-07` | P1 | Split List / Map View | Optional toggle to view listings on an interactive map (clustering + price pins) using fuzzy privacy circles when exact street pin is hidden. |
| `FR-DISC-08` | P1 | Saved Search & Price-Drop Alerts | Buyers save filter combinations and receive daily/weekly email digests when new matching listings publish or prices drop. |

---

### 8.6 Property Detail Page (`FR-PDP`)

| ID | Priority | Requirement | Acceptance Criteria / Business Rules |
| :--- | :---: | :--- | :--- |
| `FR-PDP-01` | P0 | Editorial hero & key facts bar | Breadcrumb (`Home / State / Area / Title`), `Share` & `Save` buttons, 5-photo mosaic (`Show all [N] photos`), `Video Tour` anchor button, title, bold price (+ calculated `Price / sqm` when area exists), single-row horizontal divider facts bar. |
| `FR-PDP-02` | P0 | Structured description, amenities & title section | Clean typography (`max-width: 68ch` for reading comfort), expandable if `> 600 chars`, grouped Amenities grid with restrained line icons, dedicated **Documentation & Title** block showing declared document status + disclaimer (*"Always conduct independent legal verification & physical search before making payment"*). |
| `FR-PDP-03` | P0 | Dedicated Video Tour section | Placed cleanly below description (also jumped to from gallery button). Displays lazy YouTube embed player, video title, and subtle YouTube source credit. Hidden cleanly if no video is attached. |
| `FR-PDP-04` | P0 | Approximate location map | Displays clean neighborhood pin or `500m` privacy radius circle (seller chooses `Exact Pin` vs `Approximate Area` in Step 1). Includes nearby landmark tags when provided. |
| `FR-PDP-05` | P0 | Sticky Seller Inquiry Card | Stays sticky on scroll (desktop) or collapses into fixed bottom action bar (mobile): Seller avatar, Name, Verification tier, Response time, Listing Ref ID (`#EM8492`), Primary CTA `Schedule Inspection`, Secondary `Message on WhatsApp`, Tertiary `Call Seller` (click-to-reveal). |
| `FR-PDP-06` | P0 | Similar properties rail | Displays `4` similar active listings matching category + city/price band (`±30%`), excluding current listing. |
| `FR-PDP-07` | P0 | Rich Social Sharing & SEO | Dynamic Open Graph (`og:image` = cover photo, title, formatted price) so sharing a listing on WhatsApp/X generates a crisp preview card. Injects `application/ld+json` (`RealEstateListing` / `Offer`). |

---

### 8.7 Inquiries, WhatsApp & Inspection Booking (`FR-LEAD`)

| ID | Priority | Requirement | Acceptance Criteria / Business Rules |
| :--- | :---: | :--- | :--- |
| `FR-LEAD-01` | P0 | In-app inquiry form | Fields: Full Name, Email, Phone Number, Message (pre-filled politely: *"Hi, I'm interested in [Title] (Ref #EM8492). Is it still available?"*). Authenticated buyers have fields pre-populated. Triggers email + dashboard inbox record. |
| `FR-LEAD-02` | P0 | Inspection booking request | Date picker (today + 1 to +30 days), Preferred time slot (`Morning 9–12`, `Afternoon 12–3`, `Late Afternoon 3–6`), Visit mode (`In-Person`, `Live Video Walkthrough`), buyer contact details. Creates lead record with status `PENDING_CONFIRMATION`. Seller can `Confirm`, `Propose New Time`, or `Decline`. |
| `FR-LEAD-03` | P0 | Pre-filled WhatsApp deep link | Generates `https://wa.me/{E164_PHONE}?text={ENCODED_MSG}` containing listing title, price, Ref ID, and canonical URL. Logs anonymous `whatsapp_click` event for seller analytics **before** redirect. |
| `FR-LEAD-04` | P0 | Anti-scraping phone reveal | Raw phone number is NOT rendered in initial HTML/DOM. Clicking `Call Seller` triggers `POST /api/v1/listings/{id}/reveal-phone` (rate-limited per IP/user), returns number, displays `tel:` link, and increments `call_reveal` analytics. |
| `FR-LEAD-05` | P0 | Spam & bot protection | Turnstile/invisible honeypot + rate limits (`max 10 inquiries/hour` per user/IP, `max 30 phone reveals/hour`). |

---

### 8.8 Buyer Account, Seller Dashboard & Admin Console (`FR-BUY`, `FR-DASH`, `FR-ADMIN`)

- **`FR-BUY-01` (P0) Saved Properties (`/saved`):** Persist favorites in DB for signed-in users; `localStorage` fallback for guests with automatic merge on login.
- **`FR-BUY-02` (P0) My Inquiries & Inspections (`/inquiries`):** Chronological table of submitted inquiries/viewings with status badges (`Sent`, `Confirmed`, `Rescheduled`).
- **`FR-BUY-03` (P1) Side-by-Side Comparison (`/compare`):** Compare up to `4` saved properties across price, price/sqm, size, bedrooms, title doc, video availability, and amenities.
- **`FR-DASH-01` (P0) Listings Manager (`/dashboard/listings`):** Filter tabs (`All`, `Active`, `Drafts`, `Pending`, `Under Offer`, `Sold`, `Needs Changes`). Quick actions: `Edit`, `View Live`, `Mark Under Offer`, `Mark Sold`, `Share`, `Delete/Archive`. Displays per-listing KPIs: Views, Photo count (`X/20`), Saves, Inquiries, WhatsApp clicks.
- **`FR-DASH-02` (P0) Seller Lead Inbox (`/dashboard/inquiries`):** Filter by `New`, `Contacted`, `Scheduled`, `Closed`. One-click WhatsApp reply, status updates, and private seller notes.
- **`FR-ADMIN-01` (P0) Moderation Queue (`/admin/moderation`):** Displays `PENDING_REVIEW` listings oldest-first. Reviewers inspect full gallery (up to 20 photos), embedded YouTube video, price reasonableness check (flags outliers `< 30%` of area median), duplicate hash alerts, and title declaration. One-click `Approve`, `Request Changes` (multi-select templated reasons + custom note), or `Reject`.
- **`FR-ADMIN-02` (P0) Verification & KYC Console (`/admin/verification`):** Review uploaded seller IDs/CAC docs via short-lived signed URLs (never public); grant/revoke `Verified Identity` or `Verified Agency` badges.
- **`FR-ADMIN-03` (P0) User Reports Triage (`/admin/reports`):** Buyers can flag any listing (`Fraud/Scam`, `Already Sold`, `Fake Photos`, `Wrong Price/Location`, `Offensive/Broken Video`, `Duplicate`). Auto-flags listing for priority re-review after `3` unique reports.
- **`FR-ADMIN-04` (P0) Taxonomy & Audit Log (`/admin/taxonomy`, `/admin/audit`):** Manage States/Cities/Areas, Categories, Amenities, and Title Document options without code deploys. Immutable audit log captures every admin status change, KYC approval, and user ban.

---

## 9. Trust, Safety & Anti-Fraud Framework

Real estate is a high-value, fraud-sensitive market. Trust must be **earned and visibly honest** — never slapped on every card blindly.

| Verification Tier | Badge Display | Criteria Required |
| :--- | :--- | :--- |
| **Tier 0 — Standard** | *(No badge — clean neutral card)* | Email + Phone OTP verified, listing approved by moderator |
| **Tier 1 — Verified Seller** | `✓ Verified` (muted forest check) | Government ID (NIN/Passport/Driver's License) + selfie match or CAC Agency verification approved by Admin |
| **Tier 2 — Verified Property (P1)** | `✓ Verified Title` (distinct tooltip) | Physical inspection / deed sighting completed by EMBASSI or partner lawyer/surveyor |

**Built-in Fraud Guardrails:**
- Clear, understated **Buyer Safety Notice** inside the PDP inquiry card (*"Never transfer deposits or inspection fees before physically verifying the property and title documents."*).
- Ban upfront-fee scam text patterns in moderation warnings.
- Price sanity checker flags listings priced wildly below category/area median (e.g., 4-bed Lekki duplex listed at `₦1,000,000` — often a typo or scam).
- Exif GPS scrubbing protects sellers' home camera metadata from scraping.

---

## 10. Technical Architecture & Data Model

### 10.1 Recommended Reference Stack *(implementation-agnostic options noted)*

| Layer | Recommended Option | Rationale |
| :--- | :--- | :--- |
| **Frontend & SSR** | Next.js (App Router, TypeScript) + Tailwind CSS | Superior SEO (`SSR`/`ISR`), image optimization, clean component tokens, fast mobile performance |
| **Backend API** | Next.js Route Handlers / NestJS / Go API (REST JSON) | Strongly typed contracts, easy background queue integration |
| **Primary Database** | PostgreSQL 16 (+ `pg_trgm` / `PostGIS` P1) | Relational integrity for listings, ordered photos (`≤ 20`), RBAC, audit logs, geo queries |
| **Object Storage & CDN** | S3-compatible (Cloudflare R2 / AWS S3 / GCS) + CDN | Zero-egress/low-cost delivery for 20-photo galleries with `Cache-Control: immutable` |
| **Image Worker** | `sharp` (Node) / `libvips` async queue worker | Fast WebP transcoding, HEIC decoding, EXIF stripping, SHA-256 & pHash computation |
| **Search (MVP → Scale)** | PostgreSQL FTS + `pg_trgm` → Typesense / Meilisearch | Keeps MVP simple & zero-ops up to ~50k listings; drop-in upgrade at scale |
| **Transactional Email / OTP** | Resend / Postmark + Termii/Twilio (Nigeria SMS OTP) | High local SMS deliverability for OTPs + reliable moderation emails |

### 10.2 Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    USERS ||--o{ LISTINGS : owns
    USERS ||--o{ SAVED_LISTINGS : saves
    USERS ||--o{ INQUIRIES : submits
    USERS ||--o{ KYC_SUBMISSIONS : submits
    CATEGORIES ||--o{ SUBTYPES : contains
    CATEGORIES ||--o{ LISTINGS : classifies
    LOCATIONS ||--o{ LISTINGS : locates
    LISTINGS ||--o{ LISTING_PHOTOS : "has 0..20"
    LISTINGS ||--o{ LISTING_VIDEOS : "has 0..1 (MVP)"
    LISTINGS ||--o{ INQUIRIES : receives
    LISTINGS ||--o{ SAVED_LISTINGS : bookmarked
    LISTINGS ||--o{ REPORTS : flagged_by
    LISTINGS ||--o{ LISTING_AMENITIES : has
    AMENITIES ||--o{ LISTING_AMENITIES : linked
```

### 10.3 Core PostgreSQL Schema (Summary DDL)

```sql
-- Users & Seller Profiles
CREATE TABLE users (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email             CITEXT UNIQUE NOT NULL,
  phone_e164        VARCHAR(20) UNIQUE,
  password_hash     TEXT,
  full_name         VARCHAR(120) NOT NULL,
  avatar_url        TEXT,
  role              VARCHAR(20) NOT NULL DEFAULT 'USER', -- USER | ADMIN | MODERATOR
  seller_type       VARCHAR(20),                         -- OWNER | AGENT | DEVELOPER
  agency_name       VARCHAR(120),
  agency_slug       VARCHAR(140) UNIQUE,
  agency_logo_url   TEXT,
  bio               TEXT,
  email_verified_at TIMESTAMPTZ,
  phone_verified_at TIMESTAMPTZ,
  verification_tier SMALLINT NOT NULL DEFAULT 0,         -- 0=Std, 1=Verified Seller
  avg_response_mins INT,
  is_suspended      BOOLEAN NOT NULL DEFAULT FALSE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Core Listings
CREATE TABLE listings (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  short_id              VARCHAR(12) UNIQUE NOT NULL,     -- e.g. EM8492
  slug                  VARCHAR(140) NOT NULL,
  seller_id             UUID NOT NULL REFERENCES users(id),
  category_id           UUID NOT NULL REFERENCES categories(id),
  subtype_id            UUID REFERENCES subtypes(id),
  status                VARCHAR(24) NOT NULL DEFAULT 'DRAFT',
    -- DRAFT | PENDING_REVIEW | ACTIVE | CHANGES_REQUESTED | UNDER_OFFER | SOLD | REJECTED | ARCHIVED | EXPIRED
  title                 VARCHAR(120) NOT NULL,
  description           TEXT,
  price_amount          BIGINT,                          -- Stored in whole currency units (or minor kobo; document consistently)
  currency              CHAR(3) NOT NULL DEFAULT 'NGN',
  is_negotiable         BOOLEAN NOT NULL DEFAULT FALSE,
  service_charge_amount BIGINT,
  service_charge_period VARCHAR(20),                     -- ANNUAL | MONTHLY | ONE_TIME

  -- Location
  country_code          CHAR(2) NOT NULL DEFAULT 'NG',
  state_name            VARCHAR(80) NOT NULL,
  city_lga              VARCHAR(80) NOT NULL,
  neighborhood          VARCHAR(100) NOT NULL,
  street_address        VARCHAR(180),                    -- Hidden publicly if show_exact_location = false
  show_exact_location   BOOLEAN NOT NULL DEFAULT FALSE,
  latitude              NUMERIC(9,6),
  longitude             NUMERIC(9,6),

  -- Structured Specs (nullable by category)
  bedrooms              SMALLINT,
  bathrooms             SMALLINT,
  toilets               SMALLINT,
  parking_spaces        SMALLINT,
  floor_area_sqm        NUMERIC(12,2),
  land_area_value       NUMERIC(12,2),
  land_area_unit        VARCHAR(16),                     -- SQM | PLOT | ACRE | HECTARE | SQFT
  land_dimensions       VARCHAR(40),
  topography            VARCHAR(40),                     -- DRY | SANDFILLED | SWAMPY | SLOPED
  floor_level           SMALLINT,
  total_floors          SMALLINT,
  building_condition    VARCHAR(30),                     -- NEW | FAIRLY_USED | RENOVATED | SHELL | OFF_PLAN
  furnishing            VARCHAR(24),                     -- UNFURNISHED | SEMI | FURNISHED
  has_bq                BOOLEAN DEFAULT FALSE,
  year_built            SMALLINT,
  zoning                VARCHAR(40),
  title_document        VARCHAR(60),
  title_document_other  VARCHAR(100),

  -- Denormalized fast-read media counters
  photo_count           SMALLINT NOT NULL DEFAULT 0 CHECK (photo_count BETWEEN 0 AND 20),
  cover_photo_url       TEXT,
  has_video             BOOLEAN NOT NULL DEFAULT FALSE,
  verification_tier     SMALLINT NOT NULL DEFAULT 0,     -- 0 | 1 | 2

  -- Engagement & Lifecycle
  views_count           INT NOT NULL DEFAULT 0,
  saves_count           INT NOT NULL DEFAULT 0,
  inquiries_count       INT NOT NULL DEFAULT 0,
  whatsapp_clicks       INT NOT NULL DEFAULT 0,
  ownership_confirmed_at TIMESTAMPTZ,
  rejection_reason      TEXT,
  published_at          TIMESTAMPTZ,
  last_confirmed_at     TIMESTAMPTZ,
  expires_at            TIMESTAMPTZ,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Strict 0..20 Ordered Listing Photos
CREATE TABLE listing_photos (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id     UUID NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  storage_key    TEXT NOT NULL,
  url_thumb      TEXT NOT NULL,
  url_card       TEXT NOT NULL,
  url_full       TEXT NOT NULL,
  width_px       INT NOT NULL,
  height_px      INT NOT NULL,
  size_bytes     INT NOT NULL,
  sha256_hash    CHAR(64) NOT NULL,
  phash          VARCHAR(32),
  room_tag       VARCHAR(40),
  caption        VARCHAR(80),
  display_order  SMALLINT NOT NULL CHECK (display_order BETWEEN 0 AND 19),
  is_cover       BOOLEAN NOT NULL DEFAULT FALSE,
  status         VARCHAR(16) NOT NULL DEFAULT 'PROCESSING', -- PROCESSING | READY | FAILED
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (listing_id, display_order),
  UNIQUE (listing_id, sha256_hash)
);

-- YouTube Video Tours (1 active in MVP; schema supports up to 3 in P1)
CREATE TABLE listing_videos (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id        UUID NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  provider          VARCHAR(16) NOT NULL DEFAULT 'YOUTUBE',
  youtube_video_id  VARCHAR(16) NOT NULL,                -- 11-char extracted ID
  canonical_url     TEXT NOT NULL,
  is_short          BOOLEAN NOT NULL DEFAULT FALSE,
  video_title       VARCHAR(160),
  channel_name      VARCHAR(120),
  thumbnail_url     TEXT,
  label             VARCHAR(40) NOT NULL DEFAULT 'Walkthrough',
  validation_status VARCHAR(20) NOT NULL DEFAULT 'VALID', -- VALID | UNAVAILABLE | UNEMBEDDABLE
  last_checked_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  display_order     SMALLINT NOT NULL DEFAULT 0,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (listing_id, youtube_video_id)
);

-- Inquiries & Inspection Requests
CREATE TABLE inquiries (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id        UUID NOT NULL REFERENCES listings(id),
  buyer_user_id     UUID REFERENCES users(id),
  seller_id         UUID NOT NULL REFERENCES users(id),
  inquiry_type      VARCHAR(20) NOT NULL,                -- MESSAGE | INSPECTION
  buyer_name        VARCHAR(120) NOT NULL,
  buyer_email       CITEXT NOT NULL,
  buyer_phone       VARCHAR(24) NOT NULL,
  message           TEXT,
  preferred_date    DATE,
  preferred_slot    VARCHAR(20),                         -- MORNING | AFTERNOON | LATE_AFTERNOON
  inspection_mode   VARCHAR(20),                         -- IN_PERSON | VIDEO_CALL
  status            VARCHAR(24) NOT NULL DEFAULT 'NEW',  -- NEW | CONTACTED | CONFIRMED | RESCHEDULED | DECLINED | CLOSED
  seller_note       TEXT,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Key Performance Indexes
CREATE INDEX idx_listings_public_browse
  ON listings (status, category_id, state_name, published_at DESC)
  WHERE status IN ('ACTIVE', 'UNDER_OFFER');
CREATE INDEX idx_listings_price ON listings (currency, price_amount) WHERE status = 'ACTIVE';
CREATE INDEX idx_listings_location ON listings (state_name, city_lga, neighborhood);
CREATE INDEX idx_listings_seller ON listings (seller_id, status, updated_at DESC);
```

---

## 11. API Contract Specification (REST / JSON v1)

Base path: `/api/v1` · Auth: HttpOnly session cookie (or Bearer token for future mobile app).

| Method & Endpoint | Auth | Purpose |
| :--- | :---: | :--- |
| `GET /listings` | Public | Filtered, paginated search (`category`, `subtype`, `state`, `city`, `area`, `q`, `minPrice`, `maxPrice`, `beds`, `baths`, `minLandSqm`, `titleDoc`, `hasVideo`, `verified`, `sort`, `page`, `limit=24`) |
| `GET /listings/:shortId` | Public | Full PDP payload incl. ordered `photos[]` (`0..20`), `videos[]`, amenities, seller summary, similar listings |
| `POST /listings` | Seller | Create new draft listing |
| `PATCH /listings/:id` | Owner/Admin | Autosave/update listing fields & dynamic specs |
| `POST /listings/:id/photos/presign` | Owner | Request presigned upload URL(s); enforces `current_count + requested <= 20` atomically |
| `POST /listings/:id/photos/confirm` | Owner | Confirm uploaded object, enqueue `sharp` processing, return processed tile metadata |
| `PATCH /listings/:id/photos/reorder` | Owner | Batch update `display_order` array & cover photo (`order[0]`) |
| `PATCH /listings/:id/photos/:photoId` | Owner | Update `room_tag` / `caption` |
| `DELETE /listings/:id/photos/:photoId` | Owner | Delete photo (enforces `>= 3` on `ACTIVE` listings) |
| `POST /listings/:id/video/validate` | Owner | Parse & validate YouTube URL via oEmbed, return preview payload without mutating yet |
| `PUT /listings/:id/video` | Owner | Attach or replace primary YouTube video tour |
| `DELETE /listings/:id/video/:videoId` | Owner | Remove video tour from listing |
| `POST /listings/:id/submit` | Owner | Validate required fields + `3–20` photos + OTP verification + ownership declaration → `PENDING_REVIEW` |
| `POST /listings/:id/status` | Owner | Transition `ACTIVE ↔ UNDER_OFFER → SOLD / ARCHIVED` |
| `POST /listings/:id/inquiries` | Public* | Create inquiry or inspection booking (rate-limited + anti-bot) |
| `POST /listings/:id/reveal-phone` | Public* | Rate-limited phone reveal + analytics increment |
| `POST /listings/:id/whatsapp-click` | Public | Increment WhatsApp click count & return canonical `wa.me` URL |
| `POST /listings/:id/report` | Public* | Submit abuse/fraud report |
| `GET /me/saved` · `PUT/DELETE /me/saved/:id` | User | Wishlist management |
| `GET /admin/moderation` · `POST /admin/listings/:id/moderate` | Admin | Review queue & approve / request-changes / reject |

### Sample Payloads

**`POST /api/v1/listings/:id/video/validate` (Request → Response):**
```json
// Request
{ "url": "https://youtu.be/dQw4w9WgXcQ?t=15" }

// 200 OK
{
  "valid": true,
  "provider": "YOUTUBE",
  "youtubeVideoId": "dQw4w9WgXcQ",
  "canonicalUrl": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "embedUrl": "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0&playsinline=1",
  "isShort": false,
  "title": "Modern 4-Bed Contemporary Duplex Tour — Lekki Phase 1",
  "channelName": "Apex Realty TV",
  "thumbnailUrl": "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg"
}
```

**Standard Error Format (`422 Unprocessable Entity`):**
```json
{
  "error": {
    "code": "PHOTO_LIMIT_EXCEEDED",
    "message": "A listing can contain a maximum of 20 photos. You already have 18 photos attached.",
    "details": { "currentCount": 18, "maxAllowed": 20, "attemptedAdd": 5 }
  }
}
```

---

## 12. Non-Functional Requirements (NFRs)

| Category | Target Metric / Requirement |
| :--- | :--- |
| **Performance / Core Web Vitals** | `LCP < 2.2s` (4G mobile), `INP < 150ms`, `CLS < 0.02`. Home/Browse initial HTML+CSS+JS payload `< 180 KB` gzipped. |
| **API Latency** | `p95 < 200ms` for browse/search queries; `p95 < 150ms` for PDP reads (CDN + Redis cached). |
| **Media Delivery** | All gallery thumbnails served as responsive `srcset` WebP via global CDN (`Cache-Control: public, max-age=31536000, immutable`). Cover photo preloaded (`fetchpriority="high"`). Lazy-load photos `5..20` in lightbox. |
| **Accessibility** | **WCAG 2.1 AA**: contrast ≥ `4.5:1`, full keyboard navigation (`Tab`, `Esc`, `←/→` lightbox & reorder buttons), ARIA live announcements for upload count (`"Photo 6 of 20 uploaded"`), visible focus rings (`2px solid #1B4332`). |
| **Availability & Backups** | `99.9%` monthly uptime target; automated daily PostgreSQL PITR backups (30-day retention) + versioned object storage bucket. |
| **Browser & Device Matrix** | Latest 2 versions of Chrome, Safari (iOS 16+), Edge, Firefox; tested specifically on low-end Android devices (`360px` wide) and constrained 3G/4G networks common across West Africa. |
| **Observability** | Structured JSON logs, Sentry error tracking, OpenTelemetry traces, dead-letter queue alerts for failed image transcoding jobs. |

---

## 13. Security, Privacy & Compliance

- **Strict Upload Hardening:** Presigned URLs enforce exact `Content-Type` and `content-length-range` (`1 KB – 10 MB`). Uploaded images are decoded & re-encoded by `libvips`/`sharp`, neutralizing polyglot/EXIF exploits. Buckets serve media from an isolated cookieless domain (e.g., `media.embassi.com`).
- **CSP & Iframe Sandboxing:** Strict Content-Security-Policy allows `frame-src https://www.youtube-nocookie.com` **only** — no arbitrary user HTML/iframe injection permitted anywhere.
- **Privacy & Compliance (NDPR / GDPR-ready):**
  - Strip GPS coordinates and camera serials from every uploaded listing photo.
  - Sellers choose whether to expose exact street pin or `500m` approximate circle.
  - Users can export or permanently delete their account and PII (anonymizing completed audit records).
  - KYC documents stored in a private encrypted bucket with `15-min` admin-only presigned reads + access logging.
- **RBAC Enforcement:** Every mutation endpoint verifies `resource.seller_id === session.user.id || isAdmin(session)`.

---

## 14. SEO, Analytics & KPI Framework

### 14.1 North Star & Funnel Metrics
- **North Star Metric:** **Qualified Buyer Inquiries / Week** (completed inspection requests + verified message inquiries + WhatsApp lead clicks on active listings).
- **Supply Health KPIs:** Listing completion rate (`Draft → Submitted`, target `≥ 65%`), median photos per active listing (target `≥ 10`), `%` of active listings with YouTube video tour (target `≥ 35%`), median moderation SLA (target `< 4 business hours`).
- **Demand Health KPIs:** Search-to-PDP click-through rate (`≥ 22%`), PDP-to-Inquiry/WhatsApp conversion (`≥ 4.5%`), lightbox gallery engagement rate (`≥ 55%`), video tour play rate on video-enabled listings (`≥ 30%`).

### 14.2 Analytics Event Taxonomy
`search_executed` · `filter_applied` · `property_card_clicked` · `pdp_viewed` · `gallery_lightbox_opened` · `gallery_photo_swiped` · `video_tour_played` · `property_saved` · `phone_revealed` · `whatsapp_clicked` · `inquiry_submitted` · `inspection_requested` · `listing_wizard_started` · `listing_photo_uploaded` · `listing_photo_limit_hit` · `listing_video_validated` · `listing_submitted` · `listing_approved` · `listing_marked_sold`

---

## 15. Edge Cases & Failure Mode Matrix

| Scenario | Expected System Behavior |
| :--- | :--- |
| Seller drops 25 photos when 4 are already uploaded | Upload first 16 up to hard cap `20`; show calm toast listing how many were skipped. Backend rejects any direct API request exceeding `20` (`PHOTO_LIMIT_EXCEEDED`). |
| Network drops mid-upload at photo 14 of 18 | Photos 1–13 remain saved in draft safely; tile 14 shows `Retry` icon; user can retry individual failed photo without re-uploading everything. |
| Seller closes browser tab halfway through Step 3 | Autosaved draft & uploaded photos remain intact under `/dashboard/listings?tab=drafts`. |
| Seller uploads a 12 MB iPhone `.HEIC` photo | Client warns if `> 10 MB` (or optionally pre-compresses client-side using canvas/WebCodecs before upload to fit `≤ 10 MB` transparently) and server transcodes `.HEIC` → crisp `WebP`. |
| Seller pastes a YouTube playlist URL, channel link, TikTok link, or `javascript:` URI | Rejected instantly with specific format guidance; no iframe rendered; form remains usable. |
| YouTube video is private, age-restricted, or disables embedding | oEmbed check returns `UNEMBEDDABLE` / `UNAVAILABLE`; seller sees actionable tip (*"Set video visibility to Public or Unlisted and enable embedding in YouTube Studio."*). |
| YouTube video gets deleted 3 months after listing publishes | Photo gallery still works flawlessly; video slot shows understated *"Walkthrough video unavailable"* state without throwing console/page errors. |
| Seller tries to delete photo #1 (Cover) | Photo #2 automatically promotes to Cover (`display_order = 0`, `is_cover = true`). |
| Seller tries to delete down to 2 photos on a live `ACTIVE` listing | Blocked cleanly with option to add a replacement photo or unpublish to `DRAFT`. |
| Buyer shares a link to a `SOLD` listing | Page still returns `200 OK` with muted `SOLD` badge, disabled inquiry buttons, and prominent *"Explore 4 similar available properties nearby"* rail. |
| Two buyers try to click `Call Seller` simultaneously / scraper loops | Rate limit (`30/hr`) returns `429 Too Many Requests` with retry window. |

---

## 16. QA Acceptance Checklist (Key Launch Gates)

- [ ] **20-Photo Boundary Test:** Verify exact `3` min / `20` max enforcement across both UI drag-and-drop AND direct API calls (including concurrent upload race condition test).
- [ ] **Image Quality & Privacy Test:** Upload vertical iPhone photo with GPS EXIF; assert auto-rotation is upright, GPS EXIF stripped from public CDN file, WebP served, `CLS < 0.02`.
- [ ] **YouTube Format Matrix Test:** Pass `watch?v=`, `youtu.be/`, `shorts/`, `m.youtube.com`, extra timestamps, playlists, private videos, and malicious strings — verify exact expected accept/reject behavior.
- [ ] **Dynamic Taxonomy Test:** Verify Land listings hide bed/bath inputs and display plot/title specs; Houses/Apartments show beds/baths; Commercial shows zoning/parking/floor area.
- [ ] **URL State Sync Test:** Apply 5 filters + sort + page 2 → copy URL → open incognito window → exact same listings appear.
- [ ] **Anti-Slop Visual Audit:** Inspect Desktop (`1440px`, `1280px`), Tablet (`768px`), and Mobile (`390px`, `360px`) — confirm crisp hairline borders, warm linen background, zero purple/glassmorphic artifacts, tabular price alignment, WCAG AA contrast.
- [ ] **End-to-End Flow Test:** Sign up → OTP verify → create 15-photo + YouTube listing → admin approve → appears in search → buyer saves, plays video, books inspection → seller receives lead → marks listing `SOLD`.

---

## 17. Monetization Roadmap (Architected Early, Enabled Post-Liquidity)

Core standard listings stay **free at launch** to build marketplace inventory and buyer trust quickly. The data model cleanly supports future revenue layers:
1. **Featured / Boosted Listings** (`featured_until` slot on homepage/category top with subtle `"Featured"` label — never disguised as organic).
2. **Pro Agent / Developer Plans** (higher active listing limits, agency vanity page, priority review queue, lead CSV export, multi-video tours).
3. **Verified Property Inspection Add-On** (optional paid physical verification + legal title check yielding Tier 2 `Verified Title` badge).
4. **Targeted Developer Project Showcases** (editorial landing pages for multi-unit estates).

---

## 18. Phased Delivery Roadmap

| Phase | Target Window | Scope & Deliverables | Exit Criteria |
| :--- | :--- | :--- | :--- |
| **Phase 0 — Design & Architecture** | Weeks 1–2 | Finalize Figma/token system, interactive clickable prototype, DB migrations, cloud/storage provisioning, OTP/email setup | Stakeholder sign-off on PRD + visual UI components |
| **Phase 1 — MVP Core Platform** | Weeks 3–8 | Auth/OTP, 5-step wizard, **20-photo uploader + Sharp pipeline + Lightbox**, **YouTube embed pipeline**, Storefront & dynamic filters, PDP, Inquiry/WhatsApp/Inspection booking, Seller Dashboard, Admin Moderation & Reports | Internal QA + all Section 16 launch gates green |
| **Phase 1.5 — Beta Seed & Launch** | Weeks 9–10 | Onboard initial 20–50 verified agents/owners (`150+` real listings with 8–20 photos), fix mobile field bugs, launch SEO sitemaps & analytics dashboards | Production launch with `< 4 hr` moderation SLA |
| **Phase 2 — Growth & Trust+** | Weeks 11–16 | Interactive Map View, Saved Searches & Price-Drop Alerts, Side-by-Side Compare (up to 4), Tier 2 Verified Title workflow, multi-video (up to 3), perceptual duplicate hash blocking | `≥ 2x` inquiry conversion lift & repeat agent usage |
| **Phase 3 — Monetization & Scale** | Months 5+ | Featured/Boosted placements, Pro Agent subscriptions, Developer Estate pages, Typesense/Meilisearch cutover, mortgage calculator widget, PWA offline polish / mobile wrapper | Sustainable unit economics & multi-city expansion |

---

## 19. Open Decisions for Stakeholder Sign-Off

Before kicking off engineering implementation, please confirm:

1. **Brand Name:** Keep working name **EMBASSI** or substitute your preferred name/domain?
2. **Primary Launch Market & Currencies:** Confirm **Nigeria (`NGN ₦`)** as default with optional `USD`/`GBP`/`EUR` toggle, or different primary market?
3. **Moderation Policy:** Should **all** new listings require Admin approval before going live (recommended for anti-fraud & high UI quality), or auto-publish after phone verification?
4. **Property Listing Scope:** Confirm MVP is strictly **For Sale** (with `For Rent / Short-Let` deferred to Phase 2/3)?
5. **Minimum Photo Floor:** Confirm **3 minimum, 20 maximum** photos per published listing?
6. **YouTube Limit:** Confirm **1 YouTube video tour per listing** in MVP (expandable to 3 in Phase 2)?
