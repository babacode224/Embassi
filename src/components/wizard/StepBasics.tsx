"use client";

// M36 — Wizard Step 1: Category, Subtype, Title & Cascading Location

import React from "react";
import { CATEGORIES, getCategoryDef } from "@/data/taxonomy";
import { getCitiesForState, getDefaultCoords, getNeighborhoods, getStates } from "@/data/locations";
import type { CategorySlug, Listing } from "@/types/property";

export function StepBasics({
  draft,
  onPatch,
}: {
  draft: Listing;
  onPatch: (patch: Partial<Listing>) => void;
}) {
  const catDef = getCategoryDef(draft.category);
  const states = getStates();
  const cities = getCitiesForState(draft.location.state);
  const neighborhoods = getNeighborhoods(draft.location.state, draft.location.cityLga);

  function selectCategory(slug: CategorySlug) {
    const next = getCategoryDef(slug);
    onPatch({
      category: slug,
      subtype: next.subtypes[0] ?? "",
    });
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div className="field-group">
        <span className="field-label">What kind of property are you selling?</span>
        <div className="choice-grid">
          {CATEGORIES.map((c) => (
            <button
              key={c.slug}
              type="button"
              className={`choice-card ${draft.category === c.slug ? "selected" : ""}`}
              onClick={() => selectCategory(c.slug)}
            >
              <strong style={{ display: "block", fontSize: 14 }}>{c.shortLabel}</strong>
              <span style={{ fontSize: 11.5, color: "var(--text-secondary)", marginTop: 3, display: "block" }}>
                {c.subtypes.slice(0, 2).join(", ")}…
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="form-grid-2">
        <div className="field-group">
          <label className="field-label" htmlFor="w-subtype">
            Property Subtype
          </label>
          <select
            id="w-subtype"
            className="select"
            value={draft.subtype}
            onChange={(e) => onPatch({ subtype: e.target.value })}
          >
            {catDef.subtypes.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="w-title">
            Listing Title ({draft.title.length}/90)
          </label>
          <input
            id="w-title"
            className="input"
            maxLength={90}
            value={draft.title}
            onChange={(e) => onPatch({ title: e.target.value })}
            placeholder="e.g. 4-Bedroom Contemporary Duplex with BQ"
          />
          <span className="field-hint">Keep it clear, factual, and 10–90 characters.</span>
        </div>
      </div>

      <hr className="divider" style={{ margin: "4px 0" }} />

      <div className="form-grid-3">
        <div className="field-group">
          <label className="field-label" htmlFor="w-state">
            State / Region
          </label>
          <select
            id="w-state"
            className="select"
            value={draft.location.state}
            onChange={(e) => {
              const st = e.target.value;
              const nextCity = getCitiesForState(st)[0] ?? "";
              const nextArea = getNeighborhoods(st, nextCity)[0] ?? "";
              const coords = getDefaultCoords(st, nextCity);
              onPatch({
                location: {
                  ...draft.location,
                  state: st,
                  cityLga: nextCity,
                  neighborhood: nextArea,
                  latitude: coords.lat,
                  longitude: coords.lng,
                },
              });
            }}
          >
            {states.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="w-city">
            City / LGA
          </label>
          <select
            id="w-city"
            className="select"
            value={draft.location.cityLga}
            onChange={(e) => {
              const cityLga = e.target.value;
              const nextArea = getNeighborhoods(draft.location.state, cityLga)[0] ?? "";
              const coords = getDefaultCoords(draft.location.state, cityLga);
              onPatch({
                location: {
                  ...draft.location,
                  cityLga,
                  neighborhood: nextArea,
                  latitude: coords.lat,
                  longitude: coords.lng,
                },
              });
            }}
          >
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="w-area">
            Neighborhood / Estate
          </label>
          <input
            id="w-area"
            list="w-area-options"
            className="input"
            value={draft.location.neighborhood}
            onChange={(e) =>
              onPatch({ location: { ...draft.location, neighborhood: e.target.value } })
            }
            placeholder="e.g. Lekki Phase 1"
          />
          <datalist id="w-area-options">
            {neighborhoods.map((n) => (
              <option key={n} value={n} />
            ))}
          </datalist>
        </div>
      </div>

      <div className="form-grid-2">
        <div className="field-group">
          <label className="field-label" htmlFor="w-street">
            Street / Plot Address (optional)
          </label>
          <input
            id="w-street"
            className="input"
            value={draft.location.streetAddress ?? ""}
            onChange={(e) =>
              onPatch({ location: { ...draft.location, streetAddress: e.target.value } })
            }
            placeholder="Plot 12, Palm Springs Close"
          />
        </div>

        <div className="field-group" style={{ justifyContent: "center" }}>
          <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5, marginTop: 18 }}>
            <input
              type="checkbox"
              checked={draft.location.showExactLocation}
              onChange={(e) =>
                onPatch({
                  location: { ...draft.location, showExactLocation: e.target.checked },
                })
              }
            />
            Display exact street address publicly (otherwise a 500m privacy radius is shown)
          </label>
        </div>
      </div>
    </div>
  );
}
