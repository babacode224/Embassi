"use client";

// M46 — Report Listing Modal (Flows directly to Admin Triage Queue)

import React, { useState } from "react";
import { Modal } from "@/components/ui/Primitives";
import { REPORT_REASONS } from "@/data/reference";
import type { Listing, ReportReason } from "@/types/property";
import { useEmbassi } from "@/lib/store";

export function ReportModal({
  open,
  onClose,
  listing,
}: {
  open: boolean;
  onClose: () => void;
  listing: Listing;
}) {
  const { submitReport } = useEmbassi();
  const [reason, setReason] = useState<ReportReason>(REPORT_REASONS[0]);
  const [details, setDetails] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    submitReport({
      listingId: listing.id,
      listingShortId: listing.shortId,
      listingTitle: listing.title,
      reason,
      details: details.trim() || "Flagged by marketplace visitor.",
      reporterEmail: email.trim() || undefined,
    });
    setDetails("");
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Report this listing"
      subtitle={`Listing #${listing.shortId} · Our Trust Team reviews reports within 4 business hours.`}
    >
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div className="field-group">
          <label className="field-label" htmlFor="rep-reason">
            Reason
          </label>
          <select
            id="rep-reason"
            className="select"
            value={reason}
            onChange={(e) => setReason(e.target.value as ReportReason)}
          >
            {REPORT_REASONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="rep-details">
            Additional details
          </label>
          <textarea
            id="rep-details"
            className="textarea"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Share what looked wrong, suspicious, or outdated…"
          />
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="rep-email">
            Your email (optional, for follow-up)
          </label>
          <input
            id="rep-email"
            type="email"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>

        <button type="submit" className="btn btn-danger btn-block">
          Submit Report
        </button>
      </form>
    </Modal>
  );
}
