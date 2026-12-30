// M49 — Complete 50-Module Architecture Registry for EMBASSI

export interface ModuleEntry {
  id: string;
  layer:
    | "Foundation & Design System"
    | "Data, Taxonomy & Store"
    | "Media Pipelines (20 Photos & YouTube)"
    | "Discovery & Storefront"
    | "Property Detail & Conversion"
    | "Seller Listing Wizard"
    | "Accounts, Buyer & Seller Dashboards"
    | "Trust, Admin & Export";
  title: string;
  filePath: string;
  route: string;
  description: string;
  status: "Built";
}

export const EMBASSI_MODULES: ModuleEntry[] = [
  // Layer A (01–06)
  { id: "M01", layer: "Foundation & Design System", title: "Brand Identity & Design Tokens", filePath: "src/styles/tokens.css", route: "/", description: "Warm linen palette, charcoal ink, deep forest accent, hairline borders, and typography scales.", status: "Built" },
  { id: "M02", layer: "Foundation & Design System", title: "Global Reset & Base Typography", filePath: "src/styles/globals.css", route: "/", description: "Accessible focus rings, tabular-nums rules, responsive containers, and skeleton animations.", status: "Built" },
  { id: "M03", layer: "Foundation & Design System", title: "Responsive App Shell & Header", filePath: "src/components/layout/Header.tsx", route: "/", description: "Sticky top bar with EMBASSI wordmark, category links, saved/compare counters, and mobile drawer.", status: "Built" },
  { id: "M04", layer: "Foundation & Design System", title: "Editorial Footer & Currency Switcher", filePath: "src/components/layout/Footer.tsx", route: "/", description: "Category/location links, NGN/USD/GBP/EUR currency switcher, safety disclaimer, and docs links.", status: "Built" },
  { id: "M05", layer: "Foundation & Design System", title: "Reusable UI Primitives & Toasts", filePath: "src/components/ui/Primitives.tsx", route: "/", description: "Toast provider, status pills, empty states, modal wrapper, and verified badges.", status: "Built" },
  { id: "M06", layer: "Foundation & Design System", title: "SEO Metadata & JSON-LD Schema", filePath: "src/lib/seo.ts", route: "/properties/contemporary-white-duplex-with-bq-em8492", description: "Slug builder, canonical URLs, and RealEstateListing structured data generator.", status: "Built" },

  // Layer B (07–12)
  { id: "M07", layer: "Data, Taxonomy & Store", title: "TypeScript Domain Models", filePath: "src/types/property.ts", route: "/modules", description: "Full typed models for listings, photos, videos, inquiries, sellers, reports, KYC, and audit logs.", status: "Built" },
  { id: "M08", layer: "Data, Taxonomy & Store", title: "2-Level Property Taxonomy", filePath: "src/data/taxonomy.ts", route: "/list-property", description: "Categories (Houses, Apartments, Land, Commercial, Mixed-Use) with dynamic attribute rules.", status: "Built" },
  { id: "M09", layer: "Data, Taxonomy & Store", title: "Title Documents & Amenities Registry", filePath: "src/data/reference.ts", route: "/list-property", description: "C of O, Governor's Consent, Deed, Survey, grouped amenities, room tags, and photo limits.", status: "Built" },
  { id: "M10", layer: "Data, Taxonomy & Store", title: "Cascading Location Hierarchy", filePath: "src/data/locations.ts", route: "/properties", description: "State → City/LGA → Neighborhood dataset with map coordinates across Nigeria.", status: "Built" },
  { id: "M11", layer: "Data, Taxonomy & Store", title: "Currency & Area Unit Formatter", filePath: "src/lib/format.ts", route: "/properties", description: "Multi-currency display conversion, plot/acre/hectare↔sqm conversion, and WhatsApp link builder.", status: "Built" },
  { id: "M12", layer: "Data, Taxonomy & Store", title: "Seed Dataset & Persistent Store", filePath: "src/lib/store.tsx", route: "/", description: "12 realistic listings, 5 sellers, inquiries, reports, and localStorage state engine.", status: "Built" },

  // Layer C (13–20)
  { id: "M13", layer: "Media Pipelines (20 Photos & YouTube)", title: "Photo Quota & SHA-256 Validator", filePath: "src/lib/photo-validator.ts", route: "/list-property", description: "Enforces strict 3–20 photo limit, MIME/size checks, min dimensions, and duplicate blocking.", status: "Built" },
  { id: "M14", layer: "Media Pipelines (20 Photos & YouTube)", title: "Client-Side Image Compressor", filePath: "src/lib/image-compressor.ts", route: "/list-property", description: "HTML5 Canvas resizing and WebP/JPEG compression before saving into gallery.", status: "Built" },
  { id: "M15", layer: "Media Pipelines (20 Photos & YouTube)", title: "Multi-Photo Drag-and-Drop Uploader", filePath: "src/components/media/PhotoUploader.tsx", route: "/list-property", description: "Live X/20 tracker, dropzone, batch processing, and clear excess-file skip notifications.", status: "Built" },
  { id: "M16", layer: "Media Pipelines (20 Photos & YouTube)", title: "Photo Reorder, Cover & Captions", filePath: "src/components/media/PhotoGridManager.tsx", route: "/list-property", description: "Drag-and-drop & keyboard reorder, Set as Cover badge, room tag & 80-char caption editor.", status: "Built" },
  { id: "M17", layer: "Media Pipelines (20 Photos & YouTube)", title: "Asymmetric 5-Photo Gallery Mosaic", filePath: "src/components/media/GalleryMosaic.tsx", route: "/properties/contemporary-white-duplex-with-bq-em8492", description: "60/40 hero mosaic, adaptive 3–4 photo layout, Show all N photos & Video Tour anchors.", status: "Built" },
  { id: "M18", layer: "Media Pipelines (20 Photos & YouTube)", title: "Fullscreen 20-Photo Lightbox", filePath: "src/components/media/PhotoLightbox.tsx", route: "/properties/contemporary-white-duplex-with-bq-em8492", description: "Dark cinema modal with X/20 counter, keyboard navigation, zoom toggle & thumbnail strip.", status: "Built" },
  { id: "M19", layer: "Media Pipelines (20 Photos & YouTube)", title: "YouTube URL Parser & oEmbed Check", filePath: "src/lib/youtube.ts", route: "/list-property", description: "Allowlist parser for watch/youtu.be/shorts/embed URLs + live oEmbed metadata verification.", status: "Built" },
  { id: "M20", layer: "Media Pipelines (20 Photos & YouTube)", title: "Lazy Privacy-Enhanced YouTube Player", filePath: "src/components/media/YouTubeTourPlayer.tsx", route: "/properties/contemporary-white-duplex-with-bq-em8492", description: "Fast poster facade that mounts youtube-nocookie.com iframe only on click; supports Shorts.", status: "Built" },

  // Layer D (21–28)
  { id: "M21", layer: "Discovery & Storefront", title: "Compact Editorial Hero & Search Bar", filePath: "src/components/home/SearchHero.tsx", route: "/", description: "Clean left-aligned headline + single-row Location/Type/Price search above the fold.", status: "Built" },
  { id: "M22", layer: "Discovery & Storefront", title: "Category Icon Filter Strip", filePath: "src/components/browse/CategoryStrip.tsx", route: "/", description: "Scrollable strip for All, Houses, Apartments, Land, Commercial, Duplexes, New Builds, Video Tours.", status: "Built" },
  { id: "M23", layer: "Discovery & Storefront", title: "Location & Ref ID Autocomplete", filePath: "src/components/browse/SearchAutocomplete.tsx", route: "/properties", description: "Live dropdown grouping matching locations and direct listing short IDs (e.g., EM8492).", status: "Built" },
  { id: "M24", layer: "Discovery & Storefront", title: "Advanced Filter Drawer", filePath: "src/components/browse/FilterDrawer.tsx", route: "/properties", description: "Full category-aware filters with price presets, title doc, video/verified toggles & live count.", status: "Built" },
  { id: "M25", layer: "Discovery & Storefront", title: "Sort, Active Chips & Pagination", filePath: "src/components/browse/BrowseToolbar.tsx", route: "/properties", description: "Sort selector, removable active chips, Clear All, URL-synced query params & numbered pages.", status: "Built" },
  { id: "M26", layer: "Discovery & Storefront", title: "E-Commerce Property Card", filePath: "src/components/property/PropertyCard.tsx", route: "/", description: "4:3 photo, max-1 media badge, save heart, tabular price, dynamic spec row & Verified mark.", status: "Built" },
  { id: "M27", layer: "Discovery & Storefront", title: "Interactive Area Map Explorer", filePath: "src/components/browse/AreaMapView.tsx", route: "/properties", description: "Zero-key stylized Nigeria regional pin map with click-to-preview property popover.", status: "Built" },
  { id: "M28", layer: "Discovery & Storefront", title: "Saved Searches & Alerts Manager", filePath: "src/components/browse/SavedSearchModal.tsx", route: "/saved", description: "Save custom filter combinations with daily/weekly alert preference.", status: "Built" },

  // Layer E (29–34)
  { id: "M29", layer: "Property Detail & Conversion", title: "PDP Header, Price & Share Bar", filePath: "src/components/pdp/PdpHeader.tsx", route: "/properties/contemporary-white-duplex-with-bq-em8492", description: "Breadcrumb, Share/Copy link, Save, Compare toggle, tabular price & price/sqm calculator.", status: "Built" },
  { id: "M30", layer: "Property Detail & Conversion", title: "Key Facts Strip & Structured Specs", filePath: "src/components/pdp/PdpSpecs.tsx", route: "/properties/contemporary-white-duplex-with-bq-em8492", description: "Divider-separated facts strip + dynamic specification grid per property type.", status: "Built" },
  { id: "M31", layer: "Property Detail & Conversion", title: "Description, Amenities & Title Block", filePath: "src/components/pdp/PdpDetails.tsx", route: "/properties/contemporary-white-duplex-with-bq-em8492", description: "Expandable editorial description, icon amenity list, title doc & legal caution note.", status: "Built" },
  { id: "M32", layer: "Property Detail & Conversion", title: "Approximate Location & Landmarks", filePath: "src/components/pdp/PdpLocation.tsx", route: "/properties/contemporary-white-duplex-with-bq-em8492", description: "Privacy radius vs exact pin badge, landmark chips & coordinate preview.", status: "Built" },
  { id: "M33", layer: "Property Detail & Conversion", title: "Sticky Inquiry, WhatsApp & Phone Reveal", filePath: "src/components/pdp/InquiryCard.tsx", route: "/properties/contemporary-white-duplex-with-bq-em8492", description: "Schedule inspection, wa.me deep link, anti-scraping phone reveal & buyer safety notice.", status: "Built" },
  { id: "M34", layer: "Property Detail & Conversion", title: "Similar Rail & Mortgage Estimator", filePath: "src/components/pdp/SimilarAndMortgage.tsx", route: "/properties/contemporary-white-duplex-with-bq-em8492", description: "4 matching properties + interactive down-payment/tenure monthly mortgage calculator.", status: "Built" },

  // Layer F (35–39)
  { id: "M35", layer: "Seller Listing Wizard", title: "Wizard Shell, Stepper & Autosave", filePath: "src/components/wizard/ListingWizard.tsx", route: "/list-property", description: "5-step progress stepper, Save Draft, edit-existing mode & automatic persistence.", status: "Built" },
  { id: "M36", layer: "Seller Listing Wizard", title: "Wizard Step 1: Basics & Location", filePath: "src/components/wizard/StepBasics.tsx", route: "/list-property", description: "Category/Subtype picker, title counter, cascading locations & privacy radius toggle.", status: "Built" },
  { id: "M37", layer: "Seller Listing Wizard", title: "Wizard Step 2: Dynamic Specs & Title", filePath: "src/components/wizard/StepSpecs.tsx", route: "/list-property", description: "Adaptive form fields for Houses, Apartments, Land & Commercial + amenities & title doc.", status: "Built" },
  { id: "M38", layer: "Seller Listing Wizard", title: "Wizard Step 3: Photos & YouTube", filePath: "src/components/wizard/StepMedia.tsx", route: "/list-property", description: "Full 20-photo uploader/reorder manager paired with live YouTube validator & preview.", status: "Built" },
  { id: "M39", layer: "Seller Listing Wizard", title: "Wizard Steps 4–5: Pricing & Publish", filePath: "src/components/wizard/StepReviewPublish.tsx", route: "/list-property", description: "Price, currency, contact toggles, live preview card, readiness checklist & ownership confirmation.", status: "Built" },

  // Layer G (40–45)
  { id: "M40", layer: "Accounts, Buyer & Seller Dashboards", title: "Admin Auth API (HttpOnly Session)", filePath: "src/app/api/admin-auth/route.ts", route: "/embassi-hq", description: "Server-side signed cookie login backed by EMBASSI_ADMIN_EMAIL & EMBASSI_ADMIN_PASSWORD env vars.", status: "Built" },
  { id: "M41", layer: "Accounts, Buyer & Seller Dashboards", title: "Saved Properties & Recently Viewed", filePath: "src/app/saved/page.tsx", route: "/saved", description: "Persistent wishlist, recently viewed rail & saved search alerts list.", status: "Built" },
  { id: "M42", layer: "Accounts, Buyer & Seller Dashboards", title: "Side-by-Side Comparison (Up to 4)", filePath: "src/app/compare/page.tsx", route: "/compare", description: "Compare price, price/sqm, size, title doc, video tour & amenities with highlight toggle.", status: "Built" },
  { id: "M43", layer: "Accounts, Buyer & Seller Dashboards", title: "No-Account Submitter Info Step", filePath: "src/components/wizard/StepSubmitter.tsx", route: "/list-property", description: "Collects Name, Company, Email, Phone/WhatsApp, Role & notes with zero signup friction.", status: "Built" },
  { id: "M44", layer: "Accounts, Buyer & Seller Dashboards", title: "Submission Confirmation & Ref ID", filePath: "src/components/wizard/ListingWizard.tsx", route: "/list-property", description: "Displays tracking ref #EMxxxx confirming EMBASSI team will reach out before publishing live.", status: "Built" },
  { id: "M45", layer: "Accounts, Buyer & Seller Dashboards", title: "Inquiry Modal & HQ Lead Inbox", filePath: "src/app/embassi-hq/page.tsx", route: "/embassi-hq", description: "Inspection scheduling modal on PDP feeding directly into private Admin buyer inquiries tab.", status: "Built" },

  // Layer H (46–50)
  { id: "M46", layer: "Trust, Admin & Export", title: "Report Listing Modal & Auto-Flag", filePath: "src/components/property/ReportModal.tsx", route: "/properties/contemporary-white-duplex-with-bq-em8492", description: "Fraud/duplicate/broken-video reporting flowing directly into Admin triage queue.", status: "Built" },
  { id: "M47", layer: "Trust, Admin & Export", title: "Private Admin Submissions Inbox", filePath: "src/app/embassi-hq/page.tsx", route: "/embassi-hq", description: "Notification bell, unread banner, Call/WhatsApp/Email owner, query notes & Push to Live.", status: "Built" },
  { id: "M48", layer: "Trust, Admin & Export", title: "Admin Listings, Hide, Edit & Audit", filePath: "src/components/admin/AdminEditModal.tsx", route: "/embassi-hq", description: "Global query bar, edit modal, Hide/Delist, Mark Sold, verify badge, delete & audit log.", status: "Built" },
  { id: "M49", layer: "Trust, Admin & Export", title: "Interactive 50-Module Explorer & Docs", filePath: "src/app/modules/page.tsx", route: "/modules", description: "Live filterable tracker of all 50 built modules + project documentation viewer.", status: "Built" },
  { id: "M50", layer: "Trust, Admin & Export", title: "GitHub, Vercel & SQL Export Bundle", filePath: "docs/DATABASE_SCHEMA.sql", route: "/docs", description: "README, .env.example, vercel.json, updated EMBASSI PRD, 50-module manifest & SQL schema.", status: "Built" },
];
