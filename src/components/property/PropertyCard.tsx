"use client";

// M26 — E-Commerce Editorial Property Listing Card

import React from "react";
import Link from "next/link";
import { Heart, Images, Play } from "lucide-react";
import type { Listing } from "@/types/property";
import { formatCardSpecs, formatMoney } from "@/lib/format";
import { getListingHref } from "@/lib/seo";
import { useEmbassi } from "@/lib/store";
import { StatusPill, VerifiedBadge } from "@/components/ui/Primitives";

export function PropertyCard({ listing }: { listing: Listing }) {
  const { displayCurrency, savedIds, toggleSaved, showToast } = useEmbassi();
  const isSaved = savedIds.includes(listing.id);
  const cover = listing.photos.find((p) => p.isCover)?.url ?? listing.photos[0]?.url ?? "/images/duplex-ext.jpg";
  const href = getListingHref(listing);

  return (
    <article className="property-card">
      <div className="card-media">
        <Link href={href} aria-label={listing.title}>
          <img src={cover} alt={listing.title} loading="lazy" />
        </Link>

        <div className="card-media-badge" title={`${listing.photos.length} photos in gallery`}>
          <Images size={13} aria-hidden="true" />
          <span>{listing.photos.length} photos</span>
          {listing.video && (
            <>
              <span aria-hidden="true">·</span>
              <Play size={11} fill="currentColor" aria-hidden="true" />
              <span>Video</span>
            </>
          )}
        </div>

        <button
          type="button"
          className={`card-heart-btn ${isSaved ? "saved" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            toggleSaved(listing.id);
            showToast(isSaved ? "Removed from saved" : "Saved to wishlist", {
              tone: isSaved ? "default" : "success",
            });
          }}
          aria-label={isSaved ? "Remove from saved properties" : "Save property"}
        >
          <Heart size={16} fill={isSaved ? "currentColor" : "none"} />
        </button>

        {(listing.status === "UNDER_OFFER" || listing.status === "SOLD") && (
          <div className="card-status-overlay">
            <StatusPill status={listing.status} />
          </div>
        )}
      </div>

      <Link href={href} className="card-body">
        <div className="card-price-row">
          <span className="card-price">
            {formatMoney(listing.priceAmount, listing.currency, displayCurrency)}
          </span>
          {listing.isNegotiable && listing.status === "ACTIVE" && (
            <span style={{ fontSize: 11.5, color: "var(--text-muted)", fontWeight: 500 }}>
              Negotiable
            </span>
          )}
        </div>

        <h3 className="card-title">{listing.title}</h3>
        <p className="card-location">
          {listing.location.neighborhood}, {listing.location.state}
        </p>

        <div className="card-meta-row">
          <span className="card-specs">{formatCardSpecs(listing)}</span>
          <VerifiedBadge tier={listing.verificationTier} />
        </div>
      </Link>
    </article>
  );
}
