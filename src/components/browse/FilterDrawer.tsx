"use client";

// M24 — Advanced Category-Aware Filter Drawer / Modal

import React from "react";
import { Modal } from "@/components/ui/Primitives";
import { CATEGORIES } from "@/data/taxonomy";
import { getStates, getCitiesForState } from "@/data/locations";
import { BUILDING_CONDITIONS, TITLE_DOCUMENTS } from "@/data/reference";
import type { CategorySlug, SearchFilters } from "@/types/property";

export function FilterDrawer({
  open,
  onClose,
  filters,
  onChange,
  onReset,
  matchCount,
}: {
  open: boolean;
  onClose: () => void;
  filters: SearchFilters;
  onChange: (patch: Partial<SearchFilters>) => void;
  onReset: () => void;
  matchCount: number;
}) {
  const states = getStates();
  const cities = filters.state ? getCitiesForState(filters.state) : [];
  const activeCat =
    filters.category !== "all" ? CATEGORIES.find((c) => c.slug === filters.category) : null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Filter Properties"
      subtitle="Refine by property type, location, budget, title documentation, and media."
      maxWidth={640}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div className="form-grid-2">
          <div className="field-group">
            <label className="field-label" htmlFor="f-cat">
              Category
            </label>
            <select
              id="f-cat"
              className="select"
              value={filters.category}
              onChange={(e) =>
                onChange({ category: e.target.value as CategorySlug | "all", subtype: "" })
              }
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="f-subtype">
              Subtype
            </label>
            <select
              id="f-subtype"
              className="select"
              value={filters.subtype}
              disabled={!activeCat}
              onChange={(e) => onChange({ subtype: e.target.value })}
            >
              <option value="">Any Subtype</option>
              {activeCat?.subtypes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-grid-2">
          <div className="field-group">
            <label className="field-label" htmlFor="f-state">
              State / Region
            </label>
            <select
              id="f-state"
              className="select"
              value={filters.state}
              onChange={(e) => onChange({ state: e.target.value, cityLga: "" })}
            >
              <option value="">All States</option>
              {states.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="f-city">
              City / LGA
            </label>
            <select
              id="f-city"
              className="select"
              value={filters.cityLga}
              disabled={!filters.state}
              onChange={(e) => onChange({ cityLga: e.target.value })}
            >
              <option value="">All Cities / LGAs</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-grid-2">
          <div className="field-group">
            <label className="field-label" htmlFor="f-min-price">
              Min Price (NGN)
            </label>
            <input
              id="f-min-price"
              type="number"
              className="input tabular"
              placeholder="e.g. 20000000"
              value={filters.minPrice}
              onChange={(e) => onChange({ minPrice: e.target.value })}
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="f-max-price">
              Max Price (NGN)
            </label>
            <input
              id="f-max-price"
              type="number"
              className="input tabular"
              placeholder="e.g. 300000000"
              value={filters.maxPrice}
              onChange={(e) => onChange({ maxPrice: e.target.value })}
            />
          </div>
        </div>

        <div className="form-grid-3">
          <div className="field-group">
            <label className="field-label" htmlFor="f-beds">
              Min Bedrooms
            </label>
            <select
              id="f-beds"
              className="select"
              value={filters.beds}
              onChange={(e) => onChange({ beds: e.target.value })}
            >
              <option value="">Any</option>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={String(n)}>
                  {n}+ Beds
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="f-baths">
              Min Bathrooms
            </label>
            <select
              id="f-baths"
              className="select"
              value={filters.baths}
              onChange={(e) => onChange({ baths: e.target.value })}
            >
              <option value="">Any</option>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={String(n)}>
                  {n}+ Baths
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="f-area">
              Min Size (sqm)
            </label>
            <input
              id="f-area"
              type="number"
              className="input tabular"
              placeholder="e.g. 400"
              value={filters.minArea}
              onChange={(e) => onChange({ minArea: e.target.value })}
            />
          </div>
        </div>

        <div className="form-grid-2">
          <div className="field-group">
            <label className="field-label" htmlFor="f-title-doc">
              Title Document
            </label>
            <select
              id="f-title-doc"
              className="select"
              value={filters.titleDocument}
              onChange={(e) => onChange({ titleDocument: e.target.value })}
            >
              <option value="">Any Title Document</option>
              {TITLE_DOCUMENTS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="f-condition">
              Building Condition
            </label>
            <select
              id="f-condition"
              className="select"
              value={filters.condition}
              onChange={(e) => onChange({ condition: e.target.value })}
            >
              <option value="">Any Condition</option>
              {BUILDING_CONDITIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 18, paddingTop: 4 }}>
          <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5 }}>
            <input
              type="checkbox"
              checked={filters.hasVideo}
              onChange={(e) => onChange({ hasVideo: e.target.checked })}
            />
            Has YouTube Video Tour
          </label>
          <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5 }}>
            <input
              type="checkbox"
              checked={filters.verifiedOnly}
              onChange={(e) => onChange({ verifiedOnly: e.target.checked })}
            />
            Verified Listings Only
          </label>
          <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5 }}>
            <input
              type="checkbox"
              checked={filters.negotiableOnly}
              onChange={(e) => onChange({ negotiableOnly: e.target.checked })}
            />
            Negotiable Price
          </label>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 14,
            borderTop: "1px solid var(--border-hairline)",
          }}
        >
          <button type="button" className="btn btn-ghost" onClick={onReset}>
            Clear all filters
          </button>
          <button type="button" className="btn btn-primary tabular" onClick={onClose}>
            Show {matchCount} propert{matchCount === 1 ? "y" : "ies"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
