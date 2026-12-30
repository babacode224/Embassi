"use client";

// M27 — Interactive Area Map Explorer (Zero External API Keys Needed)

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";
import type { Listing } from "@/types/property";
import { getStateMapPos } from "@/data/locations";
import { formatCompactPrice, formatMoney } from "@/lib/format";
import { getListingHref } from "@/lib/seo";
import { useEmbassi } from "@/lib/store";
import { VerifiedBadge } from "@/components/ui/Primitives";

export function AreaMapView({ listings }: { listings: Listing[] }) {
  const { displayCurrency } = useEmbassi();
  const [selectedId, setSelectedId] = useState<string>(listings[0]?.id ?? "");

  const selected = listings.find((l) => l.id === selectedId) ?? listings[0];

  // Spread overlapping pins slightly per state index so every pin stays clickable
  const stateCounter: Record<string, number> = {};

  return (
    <div className="map-shell">
      <div className="map-canvas" role="region" aria-label="Property locations map">
        {/* Subtle topographic stylized Nigeria outline SVG */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid meet"
          style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }}
          aria-hidden="true"
        >
          <path
            d="M15,24 L36,15 L58,12 L81,18 L89,37 L80,55 L74,73 L60,86 L46,89 L32,79 L16,78 L11,57 Z"
            fill="#fafaf8"
            stroke="#dcd7ca"
            strokeWidth="0.6"
          />
          <text x="50" y="54" textAnchor="middle" fill="#b8b2a4" fontSize="3.2" letterSpacing="0.8">
            NIGERIA
          </text>
          <text x="20" y="84" textAnchor="middle" fill="#8f897d" fontSize="2.2">
            Lagos
          </text>
          <text x="52" y="42" textAnchor="middle" fill="#8f897d" fontSize="2.2">
            Abuja
          </text>
          <text x="50" y="92" textAnchor="middle" fill="#8f897d" fontSize="2.2">
            Port Harcourt
          </text>
          <text x="59" y="65" textAnchor="middle" fill="#8f897d" fontSize="2.2">
            Enugu
          </text>
        </svg>

        {listings.map((listing) => {
          const base = getStateMapPos(listing.location.state);
          const idx = stateCounter[listing.location.state] ?? 0;
          stateCounter[listing.location.state] = idx + 1;
          const offsets = [
            [0, 0],
            [5, -5],
            [-6, -4],
            [7, 4],
            [-4, 5],
            [11, -1],
            [-10, 1],
          ];
          const [ox, oy] = offsets[idx % offsets.length];
          const isActive = selected?.id === listing.id;

          return (
            <button
              key={listing.id}
              type="button"
              className={`map-pin ${isActive ? "active" : ""}`}
              style={{
                left: `${Math.min(88, Math.max(12, base.x + ox))}%`,
                top: `${Math.min(88, Math.max(14, base.y + oy))}%`,
              }}
              onClick={() => setSelectedId(listing.id)}
              title={`${listing.title} — ${listing.location.neighborhood}`}
            >
              {formatCompactPrice(listing.priceAmount, listing.currency, displayCurrency)}
            </button>
          );
        })}
      </div>

      <div>
        {selected ? (
          <div className="surface-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ aspectRatio: "4 / 3", overflow: "hidden", borderRadius: "var(--radius-sm)" }}>
              <img
                src={selected.photos[0]?.url ?? "/images/duplex-ext.jpg"}
                alt={selected.title}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                <span className="card-price">
                  {formatMoney(selected.priceAmount, selected.currency, displayCurrency)}
                </span>
                <VerifiedBadge tier={selected.verificationTier} />
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>{selected.title}</h3>
              <p
                style={{
                  fontSize: 13,
                  color: "var(--text-secondary)",
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  marginTop: 4,
                }}
              >
                <MapPin size={13} />
                {selected.location.neighborhood}, {selected.location.cityLga}, {selected.location.state}
              </p>
              <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 8 }}>
                {selected.photos.length} photos{selected.video ? " · YouTube Video Tour" : ""} ·{" "}
                {selected.specs.titleDocument}
              </p>
            </div>

            <Link href={getListingHref(selected)} className="btn btn-primary btn-block">
              Inspect Property <ArrowUpRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="surface-card">
            <p className="field-hint">Select a price pin to preview a property.</p>
          </div>
        )}
      </div>
    </div>
  );
}
