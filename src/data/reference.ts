// M09 — Title Documents, Amenities, Room Tags & Moderation Reasons Registry

import type { PhotoRoomTag, ReportReason } from "@/types/property";

export const TITLE_DOCUMENTS = [
  "Certificate of Occupancy (C of O)",
  "Governor's Consent",
  "Deed of Assignment",
  "Registered Survey Plan",
  "Gazette / Excision",
  "Letter of Allocation",
  "Freehold Title",
  "Leasehold Title",
  "Pending / In Processing",
  "Other",
] as const;

export const BUILDING_CONDITIONS = [
  "New Build",
  "Renovated",
  "Fairly Used",
  "Uncompleted / Shell",
  "Off-Plan",
] as const;

export const FURNISHING_OPTIONS = [
  "Unfurnished",
  "Semi-Furnished",
  "Furnished",
] as const;

export const TOPOGRAPHY_OPTIONS = [
  "Dry Land",
  "Sandfilled",
  "Gated Estate",
  "Waterfront",
  "Sloped",
] as const;

export const ZONING_OPTIONS = [
  "Commercial",
  "Mixed-Use",
  "Residential",
  "Industrial",
  "Agricultural",
  "Hospitality",
] as const;

export const AMENITIES_BY_GROUP: { group: string; items: string[] }[] = [
  {
    group: "Power & Utilities",
    items: [
      "24/7 Power Supply",
      "Solar / Inverter Ready",
      "Dedicated Transformer",
      "Borehole & Water Treatment",
      "Fiber Internet Ready",
    ],
  },
  {
    group: "Security & Access",
    items: [
      "24/7 Gated Security",
      "CCTV Surveillance",
      "Electric Perimeter Fence",
      "Access Control Gate",
      "Paved Access Road",
      "Good Drainage System",
    ],
  },
  {
    group: "Lifestyle & Interior",
    items: [
      "Swimming Pool",
      "Fitted Kitchen",
      "Walk-in Closet",
      "Smart Home Automation",
      "Private Cinema Room",
      "Gym / Fitness Room",
      "Elevator / Lift",
      "Balcony / Terrace",
      "Boys' Quarters (BQ)",
    ],
  },
  {
    group: "Commercial & Site",
    items: [
      "Dedicated Parking Bays",
      "Loading Bay",
      "Reception Lobby",
      "Fire Suppression System",
      "Backup Generator House",
      "Perimeter Fencing",
      "Corner Piece Exposure",
    ],
  },
];

export const ALL_AMENITIES = AMENITIES_BY_GROUP.flatMap((g) => g.items);

export const PHOTO_ROOM_TAGS: PhotoRoomTag[] = [
  "Exterior",
  "Living Room",
  "Kitchen",
  "Master Bedroom",
  "Bedroom",
  "Bathroom",
  "Compound",
  "Pool & Outdoor",
  "Road Access",
  "Survey / Boundary",
  "Floor Plan",
  "Office / Floor",
  "Amenities",
];

export const REPORT_REASONS: ReportReason[] = [
  "Fraud / Scam",
  "Already Sold",
  "Fake or Misleading Photos",
  "Wrong Price or Location",
  "Duplicate Listing",
  "Broken or Inappropriate Video",
];

export const MODERATION_TEMPLATES = [
  "Photos are blurry or contain watermarks from another platform.",
  "Price appears inconsistent with property type and location — please confirm.",
  "Title document description needs clarification.",
  "YouTube video tour link is private, deleted, or embedding is disabled.",
  "Description contains personal links or promotional spam.",
  "Listing appears to duplicate an existing active property.",
];

export const MAX_PHOTOS = 20;
export const MIN_PHOTOS_TO_PUBLISH = 3;
export const MAX_PHOTO_BYTES = 10 * 1024 * 1024; // 10 MB
export const MIN_PHOTO_DIM = 600;
