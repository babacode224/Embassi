// M06 — SEO Slugs, Canonical Paths & RealEstateListing JSON-LD Generator

import type { Listing } from "@/types/property";

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

export function getListingHref(listing: Pick<Listing, "slug" | "shortId">): string {
  return `/properties/${listing.slug}-${listing.shortId.toLowerCase()}`;
}

export function extractShortIdFromParam(param: string): string {
  const parts = param.split("-");
  return (parts[parts.length - 1] ?? param).toUpperCase();
}

export function buildListingJsonLd(listing: Listing, baseUrl = "https://embassi.vercel.app") {
  const cover = listing.photos.find((p) => p.isCover)?.url ?? listing.photos[0]?.url;
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: listing.title,
    description: listing.description,
    url: `${baseUrl}${getListingHref(listing)}`,
    image: cover ? [`${baseUrl}${cover}`] : [],
    datePosted: listing.publishedAt ?? listing.createdAt,
    offers: {
      "@type": "Offer",
      price: listing.priceAmount,
      priceCurrency: listing.currency,
      availability:
        listing.status === "SOLD"
          ? "https://schema.org/SoldOut"
          : "https://schema.org/InStock",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: listing.location.neighborhood,
      addressRegion: listing.location.state,
      addressCountry: "NG",
    },
  };
}
