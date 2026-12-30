"use client";

// M30 — PDP Key Facts Divider Strip & Dynamic Structured Specification Grid

import React from "react";
import type { Listing } from "@/types/property";
import { formatAreaLabel, formatMoney } from "@/lib/format";
import { useEmbassi } from "@/lib/store";

export function PdpSpecs({ listing }: { listing: Listing }) {
  const { displayCurrency } = useEmbassi();
  const s = listing.specs;
  const area = formatAreaLabel(listing);

  const quickFacts: string[] = [];
  if (s.bedrooms) quickFacts.push(`${s.bedrooms} Bed${s.bedrooms > 1 ? "s" : ""}`);
  if (s.bathrooms) quickFacts.push(`${s.bathrooms} Bath${s.bathrooms > 1 ? "s" : ""}`);
  if (area) quickFacts.push(area);
  if (s.topography) quickFacts.push(s.topography);
  if (s.titleDocument) quickFacts.push(s.titleDocument);
  quickFacts.push("For Sale");

  const detailed: { label: string; value: string }[] = [
    { label: "Property Type", value: listing.subtype },
    { label: "Title Document", value: s.titleDocumentOther || s.titleDocument },
  ];
  if (s.buildingCondition) detailed.push({ label: "Condition", value: s.buildingCondition });
  if (s.furnishing) detailed.push({ label: "Furnishing", value: s.furnishing });
  if (s.floorAreaSqm) detailed.push({ label: "Built / Floor Area", value: `${s.floorAreaSqm.toLocaleString("en-US")} sqm` });
  if (s.landAreaValue) {
    const unit = s.landAreaUnit ?? "sqm";
    detailed.push({
      label: "Land Area",
      value: `${s.landAreaValue.toLocaleString("en-US")} ${unit}${s.landAreaValue > 1 && unit !== "sqm" ? "s" : ""}`,
    });
  }
  if (s.landDimensions) detailed.push({ label: "Dimensions", value: s.landDimensions });
  if (s.topography) detailed.push({ label: "Topography", value: s.topography });
  if (s.parkingSpaces) detailed.push({ label: "Parking Spaces", value: `${s.parkingSpaces} vehicles` });
  if (s.floorLevel) detailed.push({ label: "Floor Level", value: `Floor ${s.floorLevel}${s.totalFloors ? ` of ${s.totalFloors}` : ""}` });
  if (!s.floorLevel && s.totalFloors) detailed.push({ label: "Total Floors", value: `${s.totalFloors}` });
  if (s.hasBq) detailed.push({ label: "Boys' Quarters (BQ)", value: "Included" });
  if (s.yearBuilt) detailed.push({ label: "Year Built", value: `${s.yearBuilt}` });
  if (s.zoning) detailed.push({ label: "Zoning", value: s.zoning });
  if (s.serviceChargeAmount) {
    detailed.push({
      label: "Service Charge / Levy",
      value: `${formatMoney(s.serviceChargeAmount, listing.currency, displayCurrency)} / ${s.serviceChargePeriod ?? "Annual"}`,
    });
  }

  return (
    <>
      <div className="pdp-facts-strip" aria-label="Key property facts">
        {quickFacts.map((item) => (
          <span key={item} className="pdp-fact-item">
            {item}
          </span>
        ))}
      </div>

      <section className="pdp-section" style={{ paddingTop: 0 }}>
        <h2 className="pdp-section-title">Specification Sheet</h2>
        <div className="specs-table-grid">
          {detailed.map((row) => (
            <div key={row.label} className="spec-cell">
              <div className="spec-cell-label">{row.label}</div>
              <div className="spec-cell-value">{row.value}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
