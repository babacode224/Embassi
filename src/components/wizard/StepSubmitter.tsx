"use client";

// No-Account Submitter Details Step (Name, Company, Email, Phone/WhatsApp, Role)

import React from "react";
import type { Listing, SellerType, SubmitterInfo } from "@/types/property";

export function StepSubmitter({
  draft,
  onPatch,
}: {
  draft: Listing;
  onPatch: (patch: Partial<Listing>) => void;
}) {
  const info: SubmitterInfo = draft.submitter ?? {
    fullName: "",
    companyName: "",
    email: "",
    phoneE164: "",
    role: "OWNER",
    additionalNotes: "",
  };

  function patchInfo(patch: Partial<SubmitterInfo>) {
    onPatch({ submitter: { ...info, ...patch } });
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div
        className="safety-note"
        style={{ marginTop: 0, background: "var(--accent-tint)", color: "var(--accent-primary)" }}
      >
        <strong>No account required.</strong> Share your contact info and property details — our
        team reviews every submission, contacts you directly to confirm details, and publishes it
        live on EMBASSI.
      </div>

      <div className="field-group">
        <span className="field-label">Are you submitting as… *</span>
        <div className="choice-grid">
          {(
            [
              { key: "OWNER", label: "Direct Owner", desc: "I own this property" },
              { key: "AGENT", label: "Agent / Realtor", desc: "Representing the owner" },
              { key: "DEVELOPER", label: "Developer / Company", desc: "Estate or corporate project" },
            ] as { key: SellerType; label: string; desc: string }[]
          ).map((r) => (
            <button
              key={r.key}
              type="button"
              className={`choice-card ${info.role === r.key ? "selected" : ""}`}
              onClick={() => patchInfo({ role: r.key })}
            >
              <strong style={{ display: "block", fontSize: 14 }}>{r.label}</strong>
              <span style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 2, display: "block" }}>
                {r.desc}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="form-grid-2">
        <div className="field-group">
          <label className="field-label" htmlFor="sub-name">
            Full Name *
          </label>
          <input
            id="sub-name"
            className="input"
            required
            value={info.fullName}
            onChange={(e) => patchInfo({ fullName: e.target.value })}
            placeholder="e.g. Chidi Nwosu"
          />
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="sub-company">
            Company / Agency Name (optional)
          </label>
          <input
            id="sub-company"
            className="input"
            value={info.companyName ?? ""}
            onChange={(e) => patchInfo({ companyName: e.target.value })}
            placeholder="e.g. Apex Realty Partners"
          />
        </div>
      </div>

      <div className="form-grid-2">
        <div className="field-group">
          <label className="field-label" htmlFor="sub-email">
            Email Address *
          </label>
          <input
            id="sub-email"
            type="email"
            className="input"
            required
            value={info.email}
            onChange={(e) => patchInfo({ email: e.target.value })}
            placeholder="you@example.com"
          />
          <span className="field-hint">Used by our team for follow-up & confirmation.</span>
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="sub-phone">
            Phone / WhatsApp Number *
          </label>
          <input
            id="sub-phone"
            type="tel"
            className="input tabular"
            required
            value={info.phoneE164}
            onChange={(e) => patchInfo({ phoneE164: e.target.value })}
            placeholder="+2348035550100"
          />
          <span className="field-hint">Include country code if outside Nigeria.</span>
        </div>
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="sub-notes">
          Best time to reach you / notes for EMBASSI team (optional)
        </label>
        <textarea
          id="sub-notes"
          className="textarea"
          style={{ minHeight: 84 }}
          value={info.additionalNotes ?? ""}
          onChange={(e) => patchInfo({ additionalNotes: e.target.value })}
          placeholder="e.g. Available on WhatsApp after 2pm. Survey plan and C of O copies ready to send."
        />
      </div>
    </div>
  );
}
