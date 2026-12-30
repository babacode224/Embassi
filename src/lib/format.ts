// M11 — Currency Formatter, Conversion, Area Unit Math & WhatsApp Deep Links

import type { CurrencyCode, LandAreaUnit, Listing } from "@/types/property";

// Indicative display rates relative to 1 NGN (clearly labeled as indicative)
const NGN_PER_UNIT: Record<CurrencyCode, number> = {
  NGN: 1,
  USD: 1550,
  GBP: 1960,
  EUR: 1680,
};

const SYMBOLS: Record<CurrencyCode, string> = {
  NGN: "₦",
  USD: "$",
  GBP: "£",
  EUR: "€",
};

export function convertCurrency(
  amount: number,
  from: CurrencyCode,
  to: CurrencyCode
): number {
  if (from === to) return amount;
  const inNgn = amount * NGN_PER_UNIT[from];
  return inNgn / NGN_PER_UNIT[to];
}

export function formatMoney(
  amount: number,
  currency: CurrencyCode,
  displayCurrency?: CurrencyCode
): string {
  const target = displayCurrency ?? currency;
  const converted = Math.round(convertCurrency(amount, currency, target));
  return `${SYMBOLS[target]}${converted.toLocaleString("en-US")}`;
}

export function formatCompactPrice(
  amount: number,
  currency: CurrencyCode,
  displayCurrency?: CurrencyCode
): string {
  const target = displayCurrency ?? currency;
  const val = convertCurrency(amount, currency, target);
  const sym = SYMBOLS[target];
  if (val >= 1_000_000_000) return `${sym}${(val / 1_000_000_000).toFixed(1).replace(/\.0$/, "")}B`;
  if (val >= 1_000_000) return `${sym}${(val / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (val >= 1_000) return `${sym}${Math.round(val / 1_000)}K`;
  return `${sym}${Math.round(val)}`;
}

export function toSqm(value: number, unit: LandAreaUnit = "sqm"): number {
  switch (unit) {
    case "sqm":
      return value;
    case "plot":
      return value * 600; // Standard Nigerian urban plot
    case "acre":
      return value * 4046.86;
    case "hectare":
      return value * 10000;
  }
}

export function getPrimaryAreaSqm(listing: Listing): number | null {
  if (listing.specs.floorAreaSqm && listing.specs.floorAreaSqm > 0) {
    return listing.specs.floorAreaSqm;
  }
  if (listing.specs.landAreaValue && listing.specs.landAreaValue > 0) {
    return toSqm(listing.specs.landAreaValue, listing.specs.landAreaUnit ?? "sqm");
  }
  return null;
}

export function formatAreaLabel(listing: Listing): string | null {
  if (listing.specs.landAreaValue && listing.category === "land") {
    const unit = listing.specs.landAreaUnit ?? "sqm";
    const plural = listing.specs.landAreaValue === 1 ? unit : unit === "sqm" ? "sqm" : `${unit}s`;
    return `${listing.specs.landAreaValue.toLocaleString("en-US")} ${plural}`;
  }
  if (listing.specs.floorAreaSqm) {
    return `${listing.specs.floorAreaSqm.toLocaleString("en-US")} sqm`;
  }
  if (listing.specs.landAreaValue) {
    const unit = listing.specs.landAreaUnit ?? "sqm";
    const plural = listing.specs.landAreaValue === 1 ? unit : unit === "sqm" ? "sqm" : `${unit}s`;
    return `${listing.specs.landAreaValue.toLocaleString("en-US")} ${plural}`;
  }
  return null;
}

export function formatCardSpecs(listing: Listing): string {
  const parts: string[] = [];
  if (listing.category === "land") {
    const area = formatAreaLabel(listing);
    if (area) parts.push(area);
    if (listing.specs.topography) parts.push(listing.specs.topography);
    if (listing.specs.titleDocument) {
      parts.push(shortenTitleDoc(listing.specs.titleDocument));
    }
    return parts.join(" · ");
  }

  if (listing.category === "commercial") {
    parts.push(listing.subtype.split(" /")[0]);
    if (listing.specs.floorAreaSqm) {
      parts.push(`${listing.specs.floorAreaSqm.toLocaleString("en-US")} sqm`);
    }
    if (listing.specs.parkingSpaces) {
      parts.push(`${listing.specs.parkingSpaces} parking`);
    }
    return parts.join(" · ");
  }

  if (listing.specs.bedrooms) parts.push(`${listing.specs.bedrooms} bed`);
  if (listing.specs.bathrooms) parts.push(`${listing.specs.bathrooms} bath`);
  const area = formatAreaLabel(listing);
  if (area) parts.push(area);
  return parts.join(" · ");
}

export function shortenTitleDoc(doc: string): string {
  if (doc.includes("C of O")) return "C of O";
  if (doc.includes("Governor")) return "Gov. Consent";
  if (doc.includes("Deed")) return "Deed of Assign.";
  if (doc.includes("Survey")) return "Reg. Survey";
  if (doc.includes("Gazette")) return "Excision/Gazette";
  if (doc.includes("Allocation")) return "Allocation";
  return doc;
}

export function formatRelativeDate(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 2) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days === 1) return "Yesterday";
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

export function buildWhatsAppUrl(
  phoneE164: string,
  listing: Listing,
  originUrl?: string
): string {
  const digits = phoneE164.replace(/[^0-9]/g, "");
  const price = formatMoney(listing.priceAmount, listing.currency);
  const url = originUrl ? `${originUrl}/properties/${listing.slug}-${listing.shortId.toLowerCase()}` : "";
  const text = `Hello, I saw this property on EMBASSI:\n*${listing.title}*\nPrice: ${price}\nRef: #${listing.shortId}${url ? `\nLink: ${url}` : ""}\nIs it still available for inspection?`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
