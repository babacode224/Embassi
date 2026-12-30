"use client";

// M41 — Saved Properties Wishlist, Recently Viewed & Saved Search Alerts

import React from "react";
import Link from "next/link";
import { Heart, Trash2, Search } from "lucide-react";
import { useEmbassi } from "@/lib/store";
import { PropertyCard } from "@/components/property/PropertyCard";
import { EmptyState } from "@/components/ui/Primitives";

export default function SavedPage() {
  const { listings, savedIds, recentlyViewedIds, savedSearches, removeSavedSearch } = useEmbassi();
  const savedListings = savedIds
    .map((id) => listings.find((l) => l.id === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const recentListings = recentlyViewedIds
    .map((id) => listings.find((l) => l.id === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  return (
    <div className="container" style={{ paddingBottom: 48 }}>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Saved Properties</h1>
          <p className="page-subtitle">
            Shortlisted listings, saved filter alerts, and properties you recently inspected.
          </p>
        </div>
        <Link href="/compare" className="btn btn-outline btn-sm">
          Open Comparison Table
        </Link>
      </div>

      {savedListings.length === 0 ? (
        <EmptyState
          icon={<Heart size={22} />}
          title="No saved properties yet"
          description="Tap the heart icon on any property card to save it here for quick review."
          action={
            <Link href="/properties" className="btn btn-primary">
              Browse Properties
            </Link>
          }
        />
      ) : (
        <div className="property-grid">
          {savedListings.map((item) => (
            <PropertyCard key={item.id} listing={item} />
          ))}
        </div>
      )}

      {savedSearches.length > 0 && (
        <section style={{ marginTop: 48 }}>
          <h2 className="pdp-section-title">Saved Searches & Alerts</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {savedSearches.map((ss) => (
              <div
                key={ss.id}
                className="surface-card"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                }}
              >
                <div>
                  <strong style={{ fontSize: 15 }}>{ss.label}</strong>
                  <p style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 2 }}>
                    {ss.filtersSummary} · {ss.frequency} digest
                  </p>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <Link
                    href={ss.queryString ? `/properties?${ss.queryString}` : "/properties"}
                    className="btn btn-outline btn-sm"
                  >
                    <Search size={14} /> Run Search
                  </Link>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => removeSavedSearch(ss.id)}
                    aria-label="Delete saved search"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {recentListings.length > 0 && (
        <section style={{ marginTop: 48 }}>
          <h2 className="pdp-section-title">Recently Viewed</h2>
          <div className="property-grid">
            {recentListings.slice(0, 3).map((item) => (
              <PropertyCard key={item.id} listing={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
