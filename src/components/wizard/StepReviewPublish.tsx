"use client";

// M39 — Wizard Steps 4 & 5: Pricing, Contact Preferences, Preview Card & Publish Gate

import React from "react";
import { Check, AlertCircle } from "lucide-react";
import type { CurrencyCode, Listing } from "@/types/property";
import { MAX_PHOTOS, MIN_PHOTOS_TO_PUBLISH } from "@/data/reference";
import { PropertyCard } from "@/components/property/PropertyCard";

export function StepPricingContact({
  draft,
  onPatch,
}: {
  draft: Listing;
  onPatch: (patch: Partial<Listing>) => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div className="form-grid-3">
        <div className="field-group">
          <label className="field-label" htmlFor="p-curr">
            Currency
          </label>
          <select
            id="p-curr"
            className="select"
            value={draft.currency}
            onChange={(e) => onPatch({ currency: e.target.value as CurrencyCode })}
          >
            <option value="NGN">NGN (₦)</option>
            <option value="USD">USD ($)</option>
            <option value="GBP">GBP (£)</option>
            <option value="EUR">EUR (€)</option>
          </select>
        </div>

        <div className="field-group" style={{ gridColumn: "span 2" }}>
          <label className="field-label" htmlFor="p-amount">
            Asking Sale Price *
          </label>
          <input
            id="p-amount"
            type="number"
            min={0}
            className="input tabular"
            value={draft.priceAmount || ""}
            onChange={(e) => onPatch({ priceAmount: Number(e.target.value) || 0 })}
            placeholder="e.g. 185000000"
          />
          <span className="field-hint">
            Every published listing requires a clear numeric price (no &ldquo;DM for price&rdquo;).
          </span>
        </div>
      </div>

      <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14 }}>
        <input
          type="checkbox"
          checked={draft.isNegotiable}
          onChange={(e) => onPatch({ isNegotiable: e.target.checked })}
        />
        Mark price as Negotiable
      </label>

      <hr className="divider" style={{ margin: "4px 0" }} />

      <div className="form-grid-2">
        <div className="field-group">
          <label className="field-label" htmlFor="p-sc">
            Service Charge / Estate Levy (optional)
          </label>
          <input
            id="p-sc"
            type="number"
            min={0}
            className="input tabular"
            value={draft.specs.serviceChargeAmount ?? ""}
            onChange={(e) =>
              onPatch({
                specs: {
                  ...draft.specs,
                  serviceChargeAmount: e.target.value ? Number(e.target.value) : undefined,
                },
              })
            }
            placeholder="e.g. 450000"
          />
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="p-sc-period">
            Billing Period
          </label>
          <select
            id="p-sc-period"
            className="select"
            value={draft.specs.serviceChargePeriod ?? "Annual"}
            onChange={(e) =>
              onPatch({
                specs: {
                  ...draft.specs,
                  serviceChargePeriod: e.target.value as "Annual" | "Monthly",
                },
              })
            }
          >
            <option value="Annual">Annual</option>
            <option value="Monthly">Monthly</option>
          </select>
        </div>
      </div>

      <hr className="divider" style={{ margin: "4px 0" }} />

      <div>
        <span className="field-label" style={{ display: "block", marginBottom: 10 }}>
          How can buyers contact you?
        </span>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14 }}>
            <input
              type="checkbox"
              checked={draft.contactPreferences.allowInspection}
              onChange={(e) =>
                onPatch({
                  contactPreferences: {
                    ...draft.contactPreferences,
                    allowInspection: e.target.checked,
                  },
                })
              }
            />
            Allow Inspection Slot Requests (in-app inbox)
          </label>
          <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14 }}>
            <input
              type="checkbox"
              checked={draft.contactPreferences.allowWhatsApp}
              onChange={(e) =>
                onPatch({
                  contactPreferences: {
                    ...draft.contactPreferences,
                    allowWhatsApp: e.target.checked,
                  },
                })
              }
            />
            Enable WhatsApp Deep Link Button
          </label>
          <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14 }}>
            <input
              type="checkbox"
              checked={draft.contactPreferences.allowCalls}
              onChange={(e) =>
                onPatch({
                  contactPreferences: {
                    ...draft.contactPreferences,
                    allowCalls: e.target.checked,
                  },
                })
              }
            />
            Enable Anti-Scraping Phone Reveal (Call Seller)
          </label>
        </div>
      </div>
    </div>
  );
}

export function StepReviewPublish({
  draft,
  confirmed,
  onConfirm,
}: {
  draft: Listing;
  confirmed: boolean;
  onConfirm: (val: boolean) => void;
}) {
  const sub = draft.submitter;
  const checks = [
    {
      label: "Your contact info (Name, Email & Phone/WhatsApp)",
      ok: Boolean(sub?.fullName.trim() && sub.email.trim() && sub.phoneE164.trim()),
    },
    { label: "Listing title (at least 10 chars)", ok: draft.title.trim().length >= 10 },
    { label: "Location selected (State, City & Area)", ok: Boolean(draft.location.state && draft.location.neighborhood) },
    { label: "Description written (at least 30 chars)", ok: draft.description.trim().length >= 30 },
    {
      label: `Photos uploaded (${draft.photos.length} of ${MIN_PHOTOS_TO_PUBLISH} min / ${MAX_PHOTOS} max)`,
      ok: draft.photos.length >= MIN_PHOTOS_TO_PUBLISH && draft.photos.length <= MAX_PHOTOS,
    },
    { label: "Clear numeric asking price set", ok: draft.priceAmount > 0 },
    { label: "Title document declared", ok: Boolean(draft.specs.titleDocument) },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div className="form-grid-2" style={{ alignItems: "start" }}>
        <div>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>
            Marketplace Card Preview
          </h3>
          <PropertyCard listing={{ ...draft, status: "ACTIVE" }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600 }}>Publish Readiness Checklist</h3>
          <div className="surface-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {checks.map((c) => (
              <div
                key={c.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 13.5,
                  color: c.ok ? "var(--status-verified)" : "var(--status-danger)",
                }}
              >
                {c.ok ? <Check size={16} /> : <AlertCircle size={16} />}
                <span>{c.label}</span>
              </div>
            ))}
            {draft.video && (
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, color: "var(--status-verified)" }}>
                <Check size={16} />
                <span>YouTube Video Tour attached</span>
              </div>
            )}
          </div>

          <label
            className="surface-card"
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
              fontSize: 13,
              lineHeight: 1.5,
              cursor: "pointer",
              background: confirmed ? "var(--accent-tint)" : "var(--bg-canvas)",
            }}
          >
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => onConfirm(e.target.checked)}
              style={{ marginTop: 3 }}
            />
            <span>
              I confirm I am the owner or authorized representative for this property and all
              details, asking price, title document, photos, and video link are accurate.
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}
