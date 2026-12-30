"use client";

// M29 — PDP Breadcrumb, Title, Share, Save, Compare & Price/Sqm Bar

import React from "react";
import Link from "next/link";
import { Share2, Heart, Scale } from "lucide-react";
import type { Listing } from "@/types/property";
import { formatMoney, getPrimaryAreaSqm } from "@/lib/format";
import { useEmbassi } from "@/lib/store";
import { StatusPill, VerifiedBadge } from "@/components/ui/Primitives";

export function PdpHeader({ listing }: { listing: Listing }) {
  const { displayCurrency, savedIds, compareIds, toggleSaved, toggleCompare, showToast } =
    useEmbassi();
  const isSaved = savedIds.includes(listing.id);
  const inCompare = compareIds.includes(listing.id);
  const sqm = getPrimaryAreaSqm(listing);
  const pricePerSqm = sqm && sqm > 0 ? Math.round(listing.priceAmount / sqm) : null;

  async function handleShare() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) {
        await navigator.share({ title: listing.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        showToast("Property link copied to clipboard", { tone: "success" });
      }
    } catch {
      try {
        await navigator.clipboard.writeText(url);
        showToast("Property link copied to clipboard", { tone: "success" });
      } catch {
        // user dismissed
      }
    }
  }

  return (
    <div style={{ marginBottom: 18 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          paddingTop: 22,
          paddingBottom: 14,
        }}
      >
        <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "var(--text-muted)" }}>
          <Link href="/" style={{ color: "var(--text-secondary)" }}>Home</Link>
          {" / "}
          <Link href={`/properties?state=${encodeURIComponent(listing.location.state)}`} style={{ color: "var(--text-secondary)" }}>
            {listing.location.state}
          </Link>
          {" / "}
          <span>{listing.location.neighborhood}</span>
          {" / "}
          <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>#{listing.shortId}</span>
        </nav>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => void handleShare()}>
            <Share2 size={14} /> Share
          </button>
          <button
            type="button"
            className={`btn btn-sm ${inCompare ? "btn-primary" : "btn-outline"}`}
            onClick={() => toggleCompare(listing.id)}
          >
            <Scale size={14} /> {inCompare ? "Comparing" : "Compare"}
          </button>
          <button
            type="button"
            className={`btn btn-sm ${isSaved ? "btn-dark" : "btn-outline"}`}
            onClick={() => toggleSaved(listing.id)}
          >
            <Heart size={14} fill={isSaved ? "currentColor" : "none"} /> {isSaved ? "Saved" : "Save"}
          </button>
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, marginTop: 6 }}>
        <StatusPill status={listing.status} />
        <VerifiedBadge tier={listing.verificationTier} />
        <span style={{ fontSize: 12.5, color: "var(--text-muted)" }}>
          {listing.subtype} · Ref <strong className="tabular">#{listing.shortId}</strong>
        </span>
      </div>

      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(26px, 3.2vw, 36px)",
          fontWeight: 500,
          lineHeight: 1.18,
          letterSpacing: "-0.02em",
          marginTop: 10,
        }}
      >
        {listing.title}
      </h1>

      <p style={{ fontSize: 14.5, color: "var(--text-secondary)", marginTop: 4 }}>
        {listing.location.neighborhood}, {listing.location.cityLga}, {listing.location.state}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: 12, marginTop: 12 }}>
        <span
          className="tabular"
          style={{ fontSize: "clamp(24px, 2.8vw, 30px)", fontWeight: 700, letterSpacing: "-0.015em" }}
        >
          {formatMoney(listing.priceAmount, listing.currency, displayCurrency)}
        </span>
        {listing.isNegotiable && (
          <span className="status-pill pill-neutral">Negotiable</span>
        )}
        {pricePerSqm && (
          <span className="tabular" style={{ fontSize: 13.5, color: "var(--text-muted)" }}>
            {formatMoney(pricePerSqm, listing.currency, displayCurrency)} / sqm
          </span>
        )}
      </div>
    </div>
  );
}
