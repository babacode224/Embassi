# EMBASSI — 50-Module Architecture Breakdown

All 50 modules are implemented inside this repository.

| ID | Layer | Module | Source File | Route | Status |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `M01` | Foundation & Design System | **Brand Identity & Design Tokens** | `src/styles/tokens.css` | `/` | Built |
| `M02` | Foundation & Design System | **Global Reset & Base Typography** | `src/styles/globals.css` | `/` | Built |
| `M03` | Foundation & Design System | **Responsive App Shell & Header** | `src/components/layout/Header.tsx` | `/` | Built |
| `M04` | Foundation & Design System | **Editorial Footer & Currency Switcher** | `src/components/layout/Footer.tsx` | `/` | Built |
| `M05` | Foundation & Design System | **Reusable UI Primitives & Toasts** | `src/components/ui/Primitives.tsx` | `/` | Built |
| `M06` | Foundation & Design System | **SEO Metadata & JSON-LD Schema** | `src/lib/seo.ts` | `/properties/contemporary-white-duplex-with-bq-em8492` | Built |
| `M07` | Data, Taxonomy & Store | **TypeScript Domain Models** | `src/types/property.ts` | `/modules` | Built |
| `M08` | Data, Taxonomy & Store | **2-Level Property Taxonomy** | `src/data/taxonomy.ts` | `/list-property` | Built |
| `M09` | Data, Taxonomy & Store | **Title Documents & Amenities Registry** | `src/data/reference.ts` | `/list-property` | Built |
| `M10` | Data, Taxonomy & Store | **Cascading Location Hierarchy** | `src/data/locations.ts` | `/properties` | Built |
| `M11` | Data, Taxonomy & Store | **Currency & Area Unit Formatter** | `src/lib/format.ts` | `/properties` | Built |
| `M12` | Data, Taxonomy & Store | **Seed Dataset & Persistent Store** | `src/lib/store.tsx` | `/` | Built |
| `M13` | Media Pipelines (20 Photos & YouTube) | **Photo Quota & SHA-256 Validator** | `src/lib/photo-validator.ts` | `/list-property` | Built |
| `M14` | Media Pipelines (20 Photos & YouTube) | **Client-Side Image Compressor** | `src/lib/image-compressor.ts` | `/list-property` | Built |
| `M15` | Media Pipelines (20 Photos & YouTube) | **Multi-Photo Drag-and-Drop Uploader** | `src/components/media/PhotoUploader.tsx` | `/list-property` | Built |
| `M16` | Media Pipelines (20 Photos & YouTube) | **Photo Reorder, Cover & Captions** | `src/components/media/PhotoGridManager.tsx` | `/list-property` | Built |
| `M17` | Media Pipelines (20 Photos & YouTube) | **Asymmetric 5-Photo Gallery Mosaic** | `src/components/media/GalleryMosaic.tsx` | `/properties/contemporary-white-duplex-with-bq-em8492` | Built |
| `M18` | Media Pipelines (20 Photos & YouTube) | **Fullscreen 20-Photo Lightbox** | `src/components/media/PhotoLightbox.tsx` | `/properties/contemporary-white-duplex-with-bq-em8492` | Built |
| `M19` | Media Pipelines (20 Photos & YouTube) | **YouTube URL Parser & oEmbed Check** | `src/lib/youtube.ts` | `/list-property` | Built |
| `M20` | Media Pipelines (20 Photos & YouTube) | **Lazy Privacy-Enhanced YouTube Player** | `src/components/media/YouTubeTourPlayer.tsx` | `/properties/contemporary-white-duplex-with-bq-em8492` | Built |
| `M21` | Discovery & Storefront | **Compact Editorial Hero & Search Bar** | `src/components/home/SearchHero.tsx` | `/` | Built |
| `M22` | Discovery & Storefront | **Category Icon Filter Strip** | `src/components/browse/CategoryStrip.tsx` | `/` | Built |
| `M23` | Discovery & Storefront | **Location & Ref ID Autocomplete** | `src/components/browse/SearchAutocomplete.tsx` | `/properties` | Built |
| `M24` | Discovery & Storefront | **Advanced Filter Drawer** | `src/components/browse/FilterDrawer.tsx` | `/properties` | Built |
| `M25` | Discovery & Storefront | **Sort, Active Chips & Pagination** | `src/components/browse/BrowseToolbar.tsx` | `/properties` | Built |
| `M26` | Discovery & Storefront | **E-Commerce Property Card** | `src/components/property/PropertyCard.tsx` | `/` | Built |
| `M27` | Discovery & Storefront | **Interactive Area Map Explorer** | `src/components/browse/AreaMapView.tsx` | `/properties` | Built |
| `M28` | Discovery & Storefront | **Saved Searches & Alerts Manager** | `src/components/browse/SavedSearchModal.tsx` | `/saved` | Built |
| `M29` | Property Detail & Conversion | **PDP Header, Price & Share Bar** | `src/components/pdp/PdpHeader.tsx` | `/properties/contemporary-white-duplex-with-bq-em8492` | Built |
| `M30` | Property Detail & Conversion | **Key Facts Strip & Structured Specs** | `src/components/pdp/PdpSpecs.tsx` | `/properties/contemporary-white-duplex-with-bq-em8492` | Built |
| `M31` | Property Detail & Conversion | **Description, Amenities & Title Block** | `src/components/pdp/PdpDetails.tsx` | `/properties/contemporary-white-duplex-with-bq-em8492` | Built |
| `M32` | Property Detail & Conversion | **Approximate Location & Landmarks** | `src/components/pdp/PdpLocation.tsx` | `/properties/contemporary-white-duplex-with-bq-em8492` | Built |
| `M33` | Property Detail & Conversion | **Sticky Inquiry, WhatsApp & Phone Reveal** | `src/components/pdp/InquiryCard.tsx` | `/properties/contemporary-white-duplex-with-bq-em8492` | Built |
| `M34` | Property Detail & Conversion | **Similar Rail & Mortgage Estimator** | `src/components/pdp/SimilarAndMortgage.tsx` | `/properties/contemporary-white-duplex-with-bq-em8492` | Built |
| `M35` | Seller Listing Wizard | **Wizard Shell, Stepper & Autosave** | `src/components/wizard/ListingWizard.tsx` | `/list-property` | Built |
| `M36` | Seller Listing Wizard | **Wizard Step 1: Basics & Location** | `src/components/wizard/StepBasics.tsx` | `/list-property` | Built |
| `M37` | Seller Listing Wizard | **Wizard Step 2: Dynamic Specs & Title** | `src/components/wizard/StepSpecs.tsx` | `/list-property` | Built |
| `M38` | Seller Listing Wizard | **Wizard Step 3: Photos & YouTube** | `src/components/wizard/StepMedia.tsx` | `/list-property` | Built |
| `M39` | Seller Listing Wizard | **Wizard Steps 4–5: Pricing & Publish** | `src/components/wizard/StepReviewPublish.tsx` | `/list-property` | Built |
| `M40` | Accounts, Buyer & Seller Dashboards | **Admin Auth API (HttpOnly Session)** | `src/app/api/admin-auth/route.ts` | `/embassi-hq` | Built |
| `M41` | Accounts, Buyer & Seller Dashboards | **Saved Properties & Recently Viewed** | `src/app/saved/page.tsx` | `/saved` | Built |
| `M42` | Accounts, Buyer & Seller Dashboards | **Side-by-Side Comparison (Up to 4)** | `src/app/compare/page.tsx` | `/compare` | Built |
| `M43` | Accounts, Buyer & Seller Dashboards | **No-Account Submitter Info Step** | `src/components/wizard/StepSubmitter.tsx` | `/list-property` | Built |
| `M44` | Accounts, Buyer & Seller Dashboards | **Submission Confirmation & Ref ID** | `src/components/wizard/ListingWizard.tsx` | `/list-property` | Built |
| `M45` | Accounts, Buyer & Seller Dashboards | **Inquiry Modal & HQ Lead Inbox** | `src/app/embassi-hq/page.tsx` | `/embassi-hq` | Built |
| `M46` | Trust, Admin & Export | **Report Listing Modal & Auto-Flag** | `src/components/property/ReportModal.tsx` | `/properties/contemporary-white-duplex-with-bq-em8492` | Built |
| `M47` | Trust, Admin & Export | **Private Admin Submissions Inbox** | `src/app/embassi-hq/page.tsx` | `/embassi-hq` | Built |
| `M48` | Trust, Admin & Export | **Admin Listings, Hide, Edit & Audit** | `src/components/admin/AdminEditModal.tsx` | `/embassi-hq` | Built |
| `M49` | Trust, Admin & Export | **Interactive 50-Module Explorer & Docs** | `src/app/modules/page.tsx` | `/modules` | Built |
| `M50` | Trust, Admin & Export | **GitHub, Vercel & SQL Export Bundle** | `docs/DATABASE_SCHEMA.sql` | `/docs` | Built |
