"use client";

// M42 — Side-by-Side Property Comparison (Up to 4 Properties)

import React, { useState } from "react";
import Link from "next/link";
import { Scale, X, Check } from "lucide-react";
import { useEmbassi } from "@/lib/store";
import { formatAreaLabel, formatMoney, getPrimaryAreaSqm } from "@/lib/format";
import { getListingHref } from "@/lib/seo";
import { EmptyState, VerifiedBadge } from "@/components/ui/Primitives";

export default function ComparePage() {
  const { listings, compareIds, toggleCompare, displayCurrency } = useEmbassi();
  const [diffOnly, setDiffOnly] = useState(false);

  const items = compareIds
    .map((id) => listings.find((l) => l.id === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const rows: { label: string; get: (l: (typeof items)[number]) => string }[] = [
    { label: "Price", get: (l) => formatMoney(l.priceAmount, l.currency, displayCurrency) },
    {
      label: "Price / sqm",
      get: (l) => {
        const sqm = getPrimaryAreaSqm(l);
        return sqm ? formatMoney(l.priceAmount / sqm, l.currency, displayCurrency) : "—";
      },
    },
    { label: "Category", get: (l) => l.subtype },
    { label: "Location", get: (l) => `${l.location.neighborhood}, ${l.location.state}` },
    { label: "Bedrooms", get: (l) => (l.specs.bedrooms ? `${l.specs.bedrooms}` : "—") },
    { label: "Bathrooms", get: (l) => (l.specs.bathrooms ? `${l.specs.bathrooms}` : "—") },
    { label: "Size", get: (l) => formatAreaLabel(l) ?? "—" },
    { label: "Title Document", get: (l) => l.specs.titleDocument },
    { label: "Condition", get: (l) => l.specs.buildingCondition ?? l.specs.topography ?? "—" },
    { label: "Photos", get: (l) => `${l.photos.length} / 20` },
    { label: "YouTube Tour", get: (l) => (l.video ? "Available" : "No") },
    { label: "Amenities", get: (l) => `${l.amenities.length} listed` },
  ];

  const visibleRows = diffOnly
    ? rows.filter((r) => new Set(items.map(r.get)).size > 1)
    : rows;

  return (
    <div className="container" style={{ paddingBottom: 48 }}>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Compare Properties</h1>
          <p className="page-subtitle">
            Compare up to 4 properties side-by-side ({items.length} selected).
          </p>
        </div>
        {items.length > 1 && (
          <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5 }}>
            <input
              type="checkbox"
              checked={diffOnly}
              onChange={(e) => setDiffOnly(e.target.checked)}
            />
            Highlight differences only
          </label>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={<Scale size={22} />}
          title="No properties selected to compare"
          description="Open any property page and click Compare to add up to 4 listings side-by-side."
          action={
            <Link href="/properties" className="btn btn-primary">
              Browse Properties
            </Link>
          }
        />
      ) : (
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ minWidth: 160 }}>Specification</th>
                {items.map((item) => (
                  <th key={item.id} style={{ minWidth: 230, textTransform: "none", letterSpacing: 0 }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <div style={{ position: "relative", aspectRatio: "4 / 3", borderRadius: 6, overflow: "hidden" }}>
                        <img
                          src={item.photos[0]?.url ?? "/images/duplex-ext.jpg"}
                          alt={item.title}
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                        <button
                          type="button"
                          className="tile-remove-btn"
                          onClick={() => toggleCompare(item.id)}
                          aria-label={`Remove ${item.title} from compare`}
                        >
                          <X size={13} />
                        </button>
                      </div>
                      <Link href={getListingHref(item)} style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>
                        {item.title}
                      </Link>
                      <VerifiedBadge tier={item.verificationTier} />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row) => {
                const values = items.map(row.get);
                const differs = new Set(values).size > 1;
                return (
                  <tr
                    key={row.label}
                    style={{ background: differs && items.length > 1 ? "var(--bg-canvas)" : undefined }}
                  >
                    <td style={{ fontWeight: 600, color: "var(--text-secondary)" }}>{row.label}</td>
                    {values.map((val, idx) => (
                      <td key={items[idx].id} className="tabular" style={{ fontWeight: row.label === "Price" ? 700 : 500 }}>
                        {val === "Available" ? (
                          <span className="verified-inline">
                            <Check size={14} /> Yes
                          </span>
                        ) : (
                          val
                        )}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
