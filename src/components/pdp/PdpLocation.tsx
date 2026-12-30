"use client";

// M32 — Approximate Privacy Location Radius & Nearby Landmarks

import React from "react";
import { MapPin, Shield } from "lucide-react";
import type { Listing } from "@/types/property";

export function PdpLocation({ listing }: { listing: Listing }) {
  const loc = listing.location;

  return (
    <section className="pdp-section">
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 14 }}>
        <h2 className="pdp-section-title" style={{ marginBottom: 0 }}>
          Location & Surroundings
        </h2>
        <span className="status-pill pill-neutral" style={{ display: "inline-flex", gap: 5 }}>
          <Shield size={12} />
          {loc.showExactLocation ? "Exact street shown" : "500m privacy radius"}
        </span>
      </div>

      <div className="surface-card" style={{ background: "#f2f0e9" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <span
            style={{
              width: 36,
              height: 36,
              borderRadius: "var(--radius-full)",
              background: "var(--accent-primary)",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <MapPin size={18} />
          </span>
          <div>
            <div style={{ fontWeight: 600, fontSize: 15 }}>
              {loc.neighborhood}, {loc.cityLga}
            </div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
              {loc.showExactLocation && loc.streetAddress
                ? `${loc.streetAddress}, ${loc.state}`
                : `${loc.state}, ${loc.country} · Exact address shared upon confirmed inspection`}
            </div>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            height: 150,
            borderRadius: "var(--radius-sm)",
            background: "linear-gradient(135deg, #eae7dd 0%, #f7f5ee 100%)",
            border: "1px solid var(--border-hairline)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: loc.showExactLocation ? 16 : 96,
              height: loc.showExactLocation ? 16 : 96,
              borderRadius: "var(--radius-full)",
              background: loc.showExactLocation
                ? "var(--accent-primary)"
                : "rgba(27, 67, 50, 0.14)",
              border: "2px solid var(--accent-primary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "var(--radius-full)",
                background: "var(--accent-primary)",
              }}
            />
          </div>
          <span
            className="tabular"
            style={{
              position: "absolute",
              bottom: 10,
              right: 12,
              fontSize: 11.5,
              color: "var(--text-muted)",
              background: "rgba(255,255,255,0.9)",
              padding: "2px 8px",
              borderRadius: 4,
            }}
          >
            {loc.latitude.toFixed(4)}° N, {loc.longitude.toFixed(4)}° E
          </span>
        </div>

        {loc.landmarks.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
            {loc.landmarks.map((lm) => (
              <span key={lm} className="chip-filter">
                {lm}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
