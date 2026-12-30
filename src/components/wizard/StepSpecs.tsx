"use client";

// M37 — Wizard Step 2: Dynamic Specs, Title Document, Amenities & Description

import React from "react";
import { getCategoryDef } from "@/data/taxonomy";
import {
  AMENITIES_BY_GROUP,
  BUILDING_CONDITIONS,
  FURNISHING_OPTIONS,
  TITLE_DOCUMENTS,
  TOPOGRAPHY_OPTIONS,
  ZONING_OPTIONS,
} from "@/data/reference";
import type {
  BuildingCondition,
  FurnishingStatus,
  LandAreaUnit,
  Listing,
  TopographyType,
} from "@/types/property";

export function StepSpecs({
  draft,
  onPatch,
}: {
  draft: Listing;
  onPatch: (patch: Partial<Listing>) => void;
}) {
  const def = getCategoryDef(draft.category);
  const f = def.fields;
  const s = draft.specs;

  function patchSpecs(patch: Partial<Listing["specs"]>) {
    onPatch({ specs: { ...s, ...patch } });
  }

  function toggleAmenity(item: string) {
    const exists = draft.amenities.includes(item);
    onPatch({
      amenities: exists
        ? draft.amenities.filter((a) => a !== item)
        : [...draft.amenities, item],
    });
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div
        className="safety-note"
        style={{ marginTop: 0, background: "var(--accent-tint)", color: "var(--accent-primary)" }}
      >
        Fields automatically adapt for <strong>{def.label}</strong> — irrelevant specs are hidden.
      </div>

      <div className="form-grid-3">
        {f.bedrooms !== "hidden" && (
          <div className="field-group">
            <label className="field-label" htmlFor="s-beds">
              Bedrooms {f.bedrooms === "required" && "*"}
            </label>
            <input
              id="s-beds"
              type="number"
              min={0}
              className="input tabular"
              value={s.bedrooms ?? ""}
              onChange={(e) => patchSpecs({ bedrooms: e.target.value ? Number(e.target.value) : undefined })}
            />
          </div>
        )}

        {f.bathrooms !== "hidden" && (
          <div className="field-group">
            <label className="field-label" htmlFor="s-baths">
              Bathrooms / Toilets {f.bathrooms === "required" && "*"}
            </label>
            <input
              id="s-baths"
              type="number"
              min={0}
              className="input tabular"
              value={s.bathrooms ?? ""}
              onChange={(e) => patchSpecs({ bathrooms: e.target.value ? Number(e.target.value) : undefined })}
            />
          </div>
        )}

        {f.parkingSpaces !== "hidden" && (
          <div className="field-group">
            <label className="field-label" htmlFor="s-park">
              Parking Spaces {f.parkingSpaces === "required" && "*"}
            </label>
            <input
              id="s-park"
              type="number"
              min={0}
              className="input tabular"
              value={s.parkingSpaces ?? ""}
              onChange={(e) =>
                patchSpecs({ parkingSpaces: e.target.value ? Number(e.target.value) : undefined })
              }
            />
          </div>
        )}

        {f.floorAreaSqm !== "hidden" && (
          <div className="field-group">
            <label className="field-label" htmlFor="s-floor-area">
              Built / Floor Area (sqm) {f.floorAreaSqm === "required" && "*"}
            </label>
            <input
              id="s-floor-area"
              type="number"
              min={0}
              className="input tabular"
              value={s.floorAreaSqm ?? ""}
              onChange={(e) =>
                patchSpecs({ floorAreaSqm: e.target.value ? Number(e.target.value) : undefined })
              }
            />
          </div>
        )}

        {f.landArea !== "hidden" && (
          <>
            <div className="field-group">
              <label className="field-label" htmlFor="s-land-val">
                Land Size {f.landArea === "required" && "*"}
              </label>
              <input
                id="s-land-val"
                type="number"
                min={0}
                step="any"
                className="input tabular"
                value={s.landAreaValue ?? ""}
                onChange={(e) =>
                  patchSpecs({ landAreaValue: e.target.value ? Number(e.target.value) : undefined })
                }
              />
            </div>
            <div className="field-group">
              <label className="field-label" htmlFor="s-land-unit">
                Land Unit
              </label>
              <select
                id="s-land-unit"
                className="select"
                value={s.landAreaUnit ?? "sqm"}
                onChange={(e) => patchSpecs({ landAreaUnit: e.target.value as LandAreaUnit })}
              >
                <option value="sqm">Square meters (sqm)</option>
                <option value="plot">Plot (≈ 600 sqm)</option>
                <option value="acre">Acre</option>
                <option value="hectare">Hectare</option>
              </select>
            </div>
          </>
        )}

        {f.landDimensions !== "hidden" && (
          <div className="field-group">
            <label className="field-label" htmlFor="s-dim">
              Dimensions {f.landDimensions === "required" && "*"}
            </label>
            <input
              id="s-dim"
              className="input"
              placeholder="e.g. 15m × 40m"
              value={s.landDimensions ?? ""}
              onChange={(e) => patchSpecs({ landDimensions: e.target.value })}
            />
          </div>
        )}

        {f.topography !== "hidden" && (
          <div className="field-group">
            <label className="field-label" htmlFor="s-topo">
              Topography / Condition {f.topography === "required" && "*"}
            </label>
            <select
              id="s-topo"
              className="select"
              value={s.topography ?? ""}
              onChange={(e) => patchSpecs({ topography: e.target.value as TopographyType })}
            >
              <option value="">Select…</option>
              {TOPOGRAPHY_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        )}

        {f.floorLevel !== "hidden" && (
          <div className="field-group">
            <label className="field-label" htmlFor="s-floor-lvl">
              Floor Level {f.floorLevel === "required" && "*"}
            </label>
            <input
              id="s-floor-lvl"
              type="number"
              className="input tabular"
              value={s.floorLevel ?? ""}
              onChange={(e) =>
                patchSpecs({ floorLevel: e.target.value ? Number(e.target.value) : undefined })
              }
            />
          </div>
        )}

        {f.totalFloors !== "hidden" && (
          <div className="field-group">
            <label className="field-label" htmlFor="s-total-floors">
              Total Floors {f.totalFloors === "required" && "*"}
            </label>
            <input
              id="s-total-floors"
              type="number"
              className="input tabular"
              value={s.totalFloors ?? ""}
              onChange={(e) =>
                patchSpecs({ totalFloors: e.target.value ? Number(e.target.value) : undefined })
              }
            />
          </div>
        )}

        {f.buildingCondition !== "hidden" && (
          <div className="field-group">
            <label className="field-label" htmlFor="s-cond">
              Condition {f.buildingCondition === "required" && "*"}
            </label>
            <select
              id="s-cond"
              className="select"
              value={s.buildingCondition ?? ""}
              onChange={(e) =>
                patchSpecs({ buildingCondition: e.target.value as BuildingCondition })
              }
            >
              <option value="">Select…</option>
              {BUILDING_CONDITIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        )}

        {f.furnishing !== "hidden" && (
          <div className="field-group">
            <label className="field-label" htmlFor="s-furn">
              Furnishing
            </label>
            <select
              id="s-furn"
              className="select"
              value={s.furnishing ?? ""}
              onChange={(e) => patchSpecs({ furnishing: e.target.value as FurnishingStatus })}
            >
              <option value="">Select…</option>
              {FURNISHING_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {f.zoning !== "hidden" && (
          <div className="field-group">
            <label className="field-label" htmlFor="s-zoning">
              Zoning {f.zoning === "required" && "*"}
            </label>
            <select
              id="s-zoning"
              className="select"
              value={s.zoning ?? ""}
              onChange={(e) => patchSpecs({ zoning: e.target.value })}
            >
              <option value="">Select…</option>
              {ZONING_OPTIONS.map((z) => (
                <option key={z} value={z}>
                  {z}
                </option>
              ))}
            </select>
          </div>
        )}

        {f.yearBuilt !== "hidden" && (
          <div className="field-group">
            <label className="field-label" htmlFor="s-year">
              Year Built
            </label>
            <input
              id="s-year"
              type="number"
              className="input tabular"
              placeholder="2026"
              value={s.yearBuilt ?? ""}
              onChange={(e) =>
                patchSpecs({ yearBuilt: e.target.value ? Number(e.target.value) : undefined })
              }
            />
          </div>
        )}
      </div>

      <div className="form-grid-2">
        <div className="field-group">
          <label className="field-label" htmlFor="s-title-doc">
            Title Document *
          </label>
          <select
            id="s-title-doc"
            className="select"
            value={s.titleDocument}
            onChange={(e) => patchSpecs({ titleDocument: e.target.value })}
          >
            {TITLE_DOCUMENTS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {f.hasBq !== "hidden" && (
          <div className="field-group" style={{ justifyContent: "center" }}>
            <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5, marginTop: 18 }}>
              <input
                type="checkbox"
                checked={Boolean(s.hasBq)}
                onChange={(e) => patchSpecs({ hasBq: e.target.checked })}
              />
              Includes Boys&apos; Quarters (BQ) / Staff Room
            </label>
          </div>
        )}
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="s-desc">
          Property Description ({draft.description.length}/5000) *
        </label>
        <textarea
          id="s-desc"
          className="textarea"
          style={{ minHeight: 140 }}
          maxLength={5000}
          value={draft.description}
          onChange={(e) => onPatch({ description: e.target.value })}
          placeholder="Describe finishes, compound size, road access, proximity to landmarks, estate rules, and documentation status…"
        />
        <span className="field-hint">Minimum 50 characters recommended for buyer trust.</span>
      </div>

      <div>
        <span className="field-label" style={{ display: "block", marginBottom: 10 }}>
          Features & Amenities ({draft.amenities.length} selected)
        </span>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {AMENITIES_BY_GROUP.map((grp) => (
            <div key={grp.group}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", marginBottom: 6 }}>
                {grp.group}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {grp.items.map((item) => {
                  const selected = draft.amenities.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleAmenity(item)}
                      className={`cat-tab ${selected ? "active" : ""}`}
                      style={{
                        border: `1px solid ${selected ? "var(--accent-primary)" : "var(--border-hairline)"}`,
                        background: selected ? "var(--accent-tint)" : "var(--bg-surface)",
                        fontSize: 12.5,
                        padding: "6px 12px",
                      }}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
