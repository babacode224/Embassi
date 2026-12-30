"use client";

// M23 — Autocomplete Search (Grouped by Locations vs Direct Ref ID / Listing Titles)

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Building } from "lucide-react";
import { LOCATIONS } from "@/data/locations";
import { useEmbassi } from "@/lib/store";
import { getListingHref } from "@/lib/seo";

export function SearchAutocomplete({
  value,
  onChange,
  placeholder = "Lekki, Ikoyi, Abuja, or Ref #EM8492",
}: {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}) {
  const router = useRouter();
  const { listings } = useEmbassi();
  const [focused, setFocused] = useState(false);

  const suggestions = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (q.length < 2) return { locations: [], matches: [] };

    const locSet: string[] = [];
    for (const node of LOCATIONS) {
      if (node.state.toLowerCase().includes(q)) locSet.push(node.state);
      for (const c of node.cities) {
        for (const n of c.neighborhoods) {
          if (n.toLowerCase().includes(q)) locSet.push(`${n}, ${node.state}`);
        }
      }
    }

    const matches = listings
      .filter(
        (l) =>
          (l.status === "ACTIVE" || l.status === "UNDER_OFFER") &&
          (l.title.toLowerCase().includes(q) ||
            l.shortId.toLowerCase().includes(q) ||
            l.location.neighborhood.toLowerCase().includes(q))
      )
      .slice(0, 4);

    return { locations: locSet.slice(0, 4), matches };
  }, [value, listings]);

  const showDropdown =
    focused && (suggestions.locations.length > 0 || suggestions.matches.length > 0);

  return (
    <div style={{ position: "relative" }}>
      <input
        type="text"
        className="search-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => window.setTimeout(() => setFocused(false), 160)}
        placeholder={placeholder}
        aria-label="Search location or listing reference"
      />
      {showDropdown && (
        <div className="autocomplete-menu" role="listbox">
          {suggestions.locations.length > 0 && (
            <div>
              <div className="autocomplete-group-label">Locations</div>
              {suggestions.locations.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  className="autocomplete-item"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    onChange(loc.split(",")[0]);
                    setFocused(false);
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <MapPin size={13} color="var(--text-muted)" /> {loc}
                  </span>
                </button>
              ))}
            </div>
          )}

          {suggestions.matches.length > 0 && (
            <div style={{ marginTop: suggestions.locations.length ? 6 : 0 }}>
              <div className="autocomplete-group-label">Matching Listings</div>
              {suggestions.matches.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="autocomplete-item"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    router.push(getListingHref(item));
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <Building size={13} color="var(--text-muted)" />
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>
                      {item.title}
                    </span>
                  </span>
                  <span className="tabular" style={{ fontSize: 11.5, color: "var(--text-muted)" }}>
                    #{item.shortId}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
