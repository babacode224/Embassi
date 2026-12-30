"use client";

// M25 — Sort Controls, Removable Active Chips, View Toggle & Numbered Pagination

import React from "react";
import { SlidersHorizontal, X, LayoutGrid, Map, BookmarkPlus } from "lucide-react";
import type { SearchFilters } from "@/types/property";

export function BrowseToolbar({
  totalCount,
  filters,
  onChange,
  onReset,
  onOpenFilters,
  onOpenSaveSearch,
  viewMode,
  onViewMode,
}: {
  totalCount: number;
  filters: SearchFilters;
  onChange: (patch: Partial<SearchFilters>) => void;
  onReset: () => void;
  onOpenFilters: () => void;
  onOpenSaveSearch: () => void;
  viewMode: "grid" | "map";
  onViewMode: (m: "grid" | "map") => void;
}) {
  const chips: { label: string; clear: () => void }[] = [];
  if (filters.q) chips.push({ label: `"${filters.q}"`, clear: () => onChange({ q: "" }) });
  if (filters.state) chips.push({ label: filters.state, clear: () => onChange({ state: "", cityLga: "" }) });
  if (filters.cityLga) chips.push({ label: filters.cityLga, clear: () => onChange({ cityLga: "" }) });
  if (filters.subtype) chips.push({ label: filters.subtype, clear: () => onChange({ subtype: "" }) });
  if (filters.minPrice)
    chips.push({
      label: `Min ₦${Number(filters.minPrice).toLocaleString("en-US")}`,
      clear: () => onChange({ minPrice: "" }),
    });
  if (filters.maxPrice)
    chips.push({
      label: `Max ₦${Number(filters.maxPrice).toLocaleString("en-US")}`,
      clear: () => onChange({ maxPrice: "" }),
    });
  if (filters.beds) chips.push({ label: `${filters.beds}+ beds`, clear: () => onChange({ beds: "" }) });
  if (filters.baths) chips.push({ label: `${filters.baths}+ baths`, clear: () => onChange({ baths: "" }) });
  if (filters.titleDocument)
    chips.push({ label: filters.titleDocument, clear: () => onChange({ titleDocument: "" }) });
  if (filters.condition)
    chips.push({ label: filters.condition, clear: () => onChange({ condition: "" }) });
  if (filters.hasVideo)
    chips.push({ label: "Video Tour", clear: () => onChange({ hasVideo: false }) });
  if (filters.verifiedOnly)
    chips.push({ label: "Verified Only", clear: () => onChange({ verifiedOnly: false }) });
  if (filters.negotiableOnly)
    chips.push({ label: "Negotiable", clear: () => onChange({ negotiableOnly: false }) });

  return (
    <div style={{ marginBottom: 20 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span className="tabular" style={{ fontSize: 14, fontWeight: 600 }}>
            {totalCount} propert{totalCount === 1 ? "y" : "ies"}
          </span>
          <button type="button" className="btn btn-outline btn-sm" onClick={onOpenFilters}>
            <SlidersHorizontal size={14} /> Filters
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onOpenSaveSearch}>
            <BookmarkPlus size={14} /> Save Search
          </button>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              display: "inline-flex",
              border: "1px solid var(--border-hairline)",
              borderRadius: "var(--radius-sm)",
              overflow: "hidden",
              background: "var(--bg-surface)",
            }}
          >
            <button
              type="button"
              className="btn btn-sm"
              style={{
                borderRadius: 0,
                background: viewMode === "grid" ? "var(--bg-inverse)" : "transparent",
                color: viewMode === "grid" ? "var(--text-on-dark)" : "var(--text-secondary)",
              }}
              onClick={() => onViewMode("grid")}
              aria-label="Grid view"
            >
              <LayoutGrid size={14} /> Grid
            </button>
            <button
              type="button"
              className="btn btn-sm"
              style={{
                borderRadius: 0,
                background: viewMode === "map" ? "var(--bg-inverse)" : "transparent",
                color: viewMode === "map" ? "var(--text-on-dark)" : "var(--text-secondary)",
              }}
              onClick={() => onViewMode("map")}
              aria-label="Map view"
            >
              <Map size={14} /> Map
            </button>
          </div>

          <label htmlFor="sort-select" className="sr-only">
            Sort properties
          </label>
          <select
            id="sort-select"
            className="select"
            style={{ width: "auto", padding: "7px 10px", fontSize: 13 }}
            value={filters.sort}
            onChange={(e) => onChange({ sort: e.target.value as SearchFilters["sort"] })}
          >
            <option value="newest">Newest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="popular">Most Viewed</option>
          </select>
        </div>
      </div>

      {chips.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12, alignItems: "center" }}>
          {chips.map((c) => (
            <span key={c.label} className="chip-filter">
              {c.label}
              <button type="button" onClick={c.clear} aria-label={`Remove ${c.label}`}>
                <X size={13} />
              </button>
            </span>
          ))}
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            style={{ fontSize: 12.5, padding: "0 8px", height: 28 }}
            onClick={onReset}
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}
