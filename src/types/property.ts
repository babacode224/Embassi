/* M07 — EMBASSI Complete TypeScript Domain Models (No-Account Submission + Hidden Admin Backend) */

export type CurrencyCode = "NGN" | "USD" | "GBP" | "EUR";

export type CategorySlug =
  | "houses"
  | "apartments"
  | "land"
  | "commercial"
  | "mixed-use";

export type ListingStatus =
  | "SUBMITTED"          // Freshly submitted via public form — awaiting admin contact
  | "CONTACTED"          // Admin reached out to owner/agent
  | "NEEDS_INFO"         // Admin queried submitter for more info/docs
  | "ACTIVE"             // Pushed live onto public storefront by Admin
  | "UNDER_OFFER"        // Publicly live with Under Offer badge
  | "HIDDEN"             // Delisted / hidden from public storefront by Admin
  | "SOLD"               // Marked Sold (SEO page stays visible, inquiry disabled)
  | "REJECTED";          // Rejected by Admin

export type SellerType = "OWNER" | "AGENT" | "DEVELOPER";

export type LandAreaUnit = "sqm" | "plot" | "acre" | "hectare";

export type BuildingCondition =
  | "New Build"
  | "Renovated"
  | "Fairly Used"
  | "Uncompleted / Shell"
  | "Off-Plan";

export type FurnishingStatus = "Unfurnished" | "Semi-Furnished" | "Furnished";

export type TopographyType = "Dry Land" | "Sandfilled" | "Sloped" | "Waterfront" | "Gated Estate";

export type PhotoRoomTag =
  | "Exterior"
  | "Living Room"
  | "Kitchen"
  | "Master Bedroom"
  | "Bedroom"
  | "Bathroom"
  | "Compound"
  | "Pool & Outdoor"
  | "Road Access"
  | "Survey / Boundary"
  | "Floor Plan"
  | "Office / Floor"
  | "Amenities";

export interface ListingPhoto {
  id: string;
  url: string;
  width: number;
  height: number;
  sizeBytes: number;
  sha256: string;
  roomTag?: PhotoRoomTag;
  caption?: string;
  displayOrder: number;
  isCover: boolean;
}

export interface ListingVideo {
  provider: "YOUTUBE";
  youtubeVideoId: string;
  canonicalUrl: string;
  embedUrl: string;
  isShort: boolean;
  title: string;
  channelName?: string;
  thumbnailUrl: string;
  durationLabel?: string;
  validationStatus: "VALID" | "UNAVAILABLE" | "UNEMBEDDABLE";
}

export interface SubmitterInfo {
  fullName: string;
  companyName?: string;
  email: string;
  phoneE164: string;
  role: SellerType;
  additionalNotes?: string;
}

export interface AdminNote {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface SellerProfile {
  id: string;
  fullName: string;
  email: string;
  phoneE164: string;
  sellerType: SellerType;
  agencyName?: string;
  agencySlug: string;
  bio: string;
  city: string;
  avatarInitials: string;
  verificationTier: 0 | 1 | 2;
  avgResponseMins: number;
  joinedAt: string;
  role: "USER" | "ADMIN";
  phoneVerified: boolean;
  emailVerified: boolean;
}

export interface ListingSpecs {
  bedrooms?: number;
  bathrooms?: number;
  toilets?: number;
  parkingSpaces?: number;
  floorAreaSqm?: number;
  landAreaValue?: number;
  landAreaUnit?: LandAreaUnit;
  landDimensions?: string;
  topography?: TopographyType;
  floorLevel?: number;
  totalFloors?: number;
  buildingCondition?: BuildingCondition;
  furnishing?: FurnishingStatus;
  hasBq?: boolean;
  yearBuilt?: number;
  zoning?: string;
  titleDocument: string;
  titleDocumentOther?: string;
  serviceChargeAmount?: number;
  serviceChargePeriod?: "Annual" | "Monthly";
}

export interface ListingLocation {
  country: string;
  state: string;
  cityLga: string;
  neighborhood: string;
  streetAddress?: string;
  showExactLocation: boolean;
  latitude: number;
  longitude: number;
  landmarks: string[];
}

export interface Listing {
  id: string;
  shortId: string;
  slug: string;
  sellerId: string;
  submitter?: SubmitterInfo; // Captured directly from no-account submission form
  category: CategorySlug;
  subtype: string;
  status: ListingStatus;
  title: string;
  description: string;
  priceAmount: number;
  currency: CurrencyCode;
  isNegotiable: boolean;
  location: ListingLocation;
  specs: ListingSpecs;
  amenities: string[];
  photos: ListingPhoto[]; // Strict max 20
  video?: ListingVideo;
  verificationTier: 0 | 1 | 2;
  contactPreferences: {
    allowWhatsApp: boolean;
    allowCalls: boolean;
    allowInspection: boolean;
  };
  adminNotes?: AdminNote[];
  isUnreadSubmission?: boolean; // Triggers notification bell in hidden Admin backend
  ownershipConfirmedAt?: string;
  rejectionReason?: string;
  viewsCount: number;
  savesCount: number;
  inquiriesCount: number;
  whatsappClicks: number;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

export type InquiryType = "MESSAGE" | "INSPECTION";
export type InquiryStatus = "NEW" | "CONTACTED" | "CONFIRMED" | "RESCHEDULED" | "DECLINED" | "CLOSED";

export interface Inquiry {
  id: string;
  listingId: string;
  listingShortId: string;
  listingTitle: string;
  sellerId: string;
  buyerUserId?: string;
  type: InquiryType;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  message: string;
  preferredDate?: string;
  preferredSlot?: "Morning (9–12)" | "Afternoon (12–3)" | "Late Afternoon (3–6)";
  inspectionMode?: "In-Person" | "Video Walkthrough";
  status: InquiryStatus;
  sellerNote?: string;
  createdAt: string;
}

export type ReportReason =
  | "Fraud / Scam"
  | "Already Sold"
  | "Fake or Misleading Photos"
  | "Wrong Price or Location"
  | "Duplicate Listing"
  | "Broken or Inappropriate Video";

export interface ListingReport {
  id: string;
  listingId: string;
  listingShortId: string;
  listingTitle: string;
  reason: ReportReason;
  details: string;
  reporterEmail?: string;
  status: "OPEN" | "RESOLVED" | "DISMISSED";
  createdAt: string;
}

export interface SavedSearch {
  id: string;
  label: string;
  queryString: string;
  filtersSummary: string;
  frequency: "Daily" | "Weekly";
  createdAt: string;
}

export interface AdminNotification {
  id: string;
  type: "NEW_SUBMISSION" | "NEW_INQUIRY" | "NEW_REPORT";
  title: string;
  message: string;
  targetId: string;
  read: boolean;
  createdAt: string;
}

export interface AuditEntry {
  id: string;
  actorName: string;
  action: string;
  target: string;
  detail: string;
  createdAt: string;
}

export interface SearchFilters {
  q: string;
  category: CategorySlug | "all";
  subtype: string;
  state: string;
  cityLga: string;
  minPrice: string;
  maxPrice: string;
  beds: string;
  baths: string;
  minArea: string;
  titleDocument: string;
  condition: string;
  hasVideo: boolean;
  verifiedOnly: boolean;
  negotiableOnly: boolean;
  sort: "newest" | "price_asc" | "price_desc" | "popular";
}
