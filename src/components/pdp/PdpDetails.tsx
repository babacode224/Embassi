"use client";

// M31 — Editorial Description, Amenities Grid & Title Documentation Panel

import React, { useState } from "react";
import { CheckCircle2, FileText } from "lucide-react";
import type { Listing } from "@/types/property";

export function PdpDetails({ listing }: { listing: Listing }) {
  const [expanded, setExpanded] = useState(false);
  const longText = listing.description.length > 420;

  return (
    <>
      <section className="pdp-section">
        <h2 className="pdp-section-title">About this Property</h2>
        <p
          style={{
            fontSize: 15,
            lineHeight: 1.7,
            color: "var(--text-primary)",
            maxWidth: "68ch",
            whiteSpace: "pre-line",
          }}
        >
          {longText && !expanded ? `${listing.description.slice(0, 420)}…` : listing.description}
        </p>
        {longText && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            style={{ marginTop: 8, paddingLeft: 0 }}
            onClick={() => setExpanded((e) => !e)}
          >
            {expanded ? "Show less" : "Read full description"}
          </button>
        )}
      </section>

      {listing.amenities.length > 0 && (
        <section className="pdp-section">
          <h2 className="pdp-section-title">Features & Amenities</h2>
          <div className="amenities-grid">
            {listing.amenities.map((item) => (
              <div key={item} className="amenity-item">
                <CheckCircle2 size={16} color="var(--accent-primary)" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="pdp-section">
        <h2 className="pdp-section-title">Documentation & Title</h2>
        <div
          className="surface-card"
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 14,
            background: "var(--bg-surface)",
          }}
        >
          <FileText size={20} color="var(--accent-primary)" style={{ marginTop: 2, flexShrink: 0 }} />
          <div>
            <p style={{ fontSize: 14.5, fontWeight: 600 }}>
              Declared Title: {listing.specs.titleDocumentOther || listing.specs.titleDocument}
            </p>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 4, lineHeight: 1.55 }}>
              {listing.verificationTier === 2
                ? "EMBASSI has sighted seller identity and preliminary supporting documentation. Independent legal search is still required before transfer of funds."
                : "Title information is declared by the seller. Always conduct an independent land registry search and physical survey verification with your lawyer before making payment."}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
