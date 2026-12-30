"use client";

// M28 — Save Search & Alert Preference Modal

import React, { useState } from "react";
import { Modal } from "@/components/ui/Primitives";
import { useEmbassi } from "@/lib/store";

export function SavedSearchModal({
  open,
  onClose,
  queryString,
  filtersSummary,
}: {
  open: boolean;
  onClose: () => void;
  queryString: string;
  filtersSummary: string;
}) {
  const { addSavedSearch } = useEmbassi();
  const [label, setLabel] = useState(filtersSummary || "My Property Search");
  const [frequency, setFrequency] = useState<"Daily" | "Weekly">("Weekly");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    addSavedSearch({
      label: label.trim() || "Saved Search",
      queryString,
      filtersSummary: filtersSummary || "All active listings",
      frequency,
    });
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Save this search"
      subtitle="Re-open this filter combo anytime and track matching properties."
    >
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="field-group">
          <label className="field-label" htmlFor="ss-label">
            Search Name
          </label>
          <input
            id="ss-label"
            className="input"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="e.g. Lagos Duplexes under ₦250M"
          />
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="ss-freq">
            Alert Frequency
          </label>
          <select
            id="ss-freq"
            className="select"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value as "Daily" | "Weekly")}
          >
            <option value="Daily">Daily digest</option>
            <option value="Weekly">Weekly digest</option>
          </select>
        </div>

        <div className="safety-note" style={{ marginTop: 0 }}>
          Filters: {filtersSummary || "All active properties"}
        </div>

        <button type="submit" className="btn btn-primary btn-block">
          Save Search
        </button>
      </form>
    </Modal>
  );
}
