"use client";

// Admin Edit / Update Listing Modal (Works for both Submissions and Live Listings)

import React, { useEffect, useState } from "react";
import { Modal } from "@/components/ui/Primitives";
import { CATEGORIES } from "@/data/taxonomy";
import { TITLE_DOCUMENTS } from "@/data/reference";
import { getStates } from "@/data/locations";
import { parseYouTubeUrl } from "@/lib/youtube";
import { slugify } from "@/lib/seo";
import type { CategorySlug, CurrencyCode, Listing, ListingStatus } from "@/types/property";

export function AdminEditModal({
  listing,
  onClose,
  onSave,
}: {
  listing: Listing | null;
  onClose: () => void;
  onSave: (updated: Listing) => void;
}) {
  const [form, setForm] = useState<Listing | null>(listing);
  const [ytUrl, setYtUrl] = useState(listing?.video?.canonicalUrl ?? "");
  const [ytError, setYtError] = useState("");

  useEffect(() => {
    setForm(listing);
    setYtUrl(listing?.video?.canonicalUrl ?? "");
    setYtError("");
  }, [listing]);

  if (!listing || !form) return null;

  const states = getStates();

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;

    let nextVideo = form.video;
    if (!ytUrl.trim()) {
      nextVideo = undefined;
    } else if (ytUrl.trim() !== form.video?.canonicalUrl) {
      const parsed = parseYouTubeUrl(ytUrl.trim());
      if (!parsed.valid || !parsed.videoId || !parsed.canonicalUrl || !parsed.embedUrl) {
        setYtError(parsed.error ?? "Invalid YouTube link.");
        return;
      }
      nextVideo = {
        provider: "YOUTUBE",
        youtubeVideoId: parsed.videoId,
        canonicalUrl: parsed.canonicalUrl,
        embedUrl: parsed.embedUrl,
        isShort: Boolean(parsed.isShort),
        title: `${form.title} — Video Tour`,
        thumbnailUrl: parsed.thumbnailUrl ?? form.photos[0]?.url ?? "/images/duplex-ext.jpg",
        validationStatus: "VALID",
      };
    }

    onSave({
      ...form,
      slug: slugify(form.title || form.slug),
      video: nextVideo,
    });
    onClose();
  }

  return (
    <Modal
      open={Boolean(listing)}
      onClose={onClose}
      title={`Edit Property #${form.shortId}`}
      subtitle="Update price, title, specs, YouTube video link, status, or verification tier."
      maxWidth={680}
    >
      <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="field-group">
          <label className="field-label" htmlFor="ae-title">
            Title
          </label>
          <input
            id="ae-title"
            className="input"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>

        <div className="form-grid-3">
          <div className="field-group">
            <label className="field-label" htmlFor="ae-status">
              Status
            </label>
            <select
              id="ae-status"
              className="select"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value as ListingStatus })}
            >
              <option value="SUBMITTED">New Submission</option>
              <option value="CONTACTED">Contacted</option>
              <option value="NEEDS_INFO">Needs Info</option>
              <option value="ACTIVE">Live (Public)</option>
              <option value="UNDER_OFFER">Under Offer</option>
              <option value="HIDDEN">Hidden / Delisted</option>
              <option value="SOLD">Sold</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="ae-cat">
              Category
            </label>
            <select
              id="ae-cat"
              className="select"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as CategorySlug })}
            >
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="ae-tier">
              Verification Badge
            </label>
            <select
              id="ae-tier"
              className="select"
              value={String(form.verificationTier)}
              onChange={(e) => setForm({ ...form, verificationTier: Number(e.target.value) as 0 | 1 | 2 })}
            >
              <option value="0">None (Unverified)</option>
              <option value="1">Tier 1 — Verified</option>
              <option value="2">Tier 2 — Verified Title</option>
            </select>
          </div>
        </div>

        <div className="form-grid-3">
          <div className="field-group">
            <label className="field-label" htmlFor="ae-curr">
              Currency
            </label>
            <select
              id="ae-curr"
              className="select"
              value={form.currency}
              onChange={(e) => setForm({ ...form, currency: e.target.value as CurrencyCode })}
            >
              <option value="NGN">NGN (₦)</option>
              <option value="USD">USD ($)</option>
              <option value="GBP">GBP (£)</option>
              <option value="EUR">EUR (€)</option>
            </select>
          </div>
          <div className="field-group" style={{ gridColumn: "span 2" }}>
            <label className="field-label" htmlFor="ae-price">
              Sale Price
            </label>
            <input
              id="ae-price"
              type="number"
              min={0}
              className="input tabular"
              value={form.priceAmount}
              onChange={(e) => setForm({ ...form, priceAmount: Number(e.target.value) || 0 })}
            />
          </div>
        </div>

        <div className="form-grid-2">
          <div className="field-group">
            <label className="field-label" htmlFor="ae-state">
              State
            </label>
            <select
              id="ae-state"
              className="select"
              value={form.location.state}
              onChange={(e) => setForm({ ...form, location: { ...form.location, state: e.target.value } })}
            >
              {states.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="ae-area">
              Neighborhood
            </label>
            <input
              id="ae-area"
              className="input"
              value={form.location.neighborhood}
              onChange={(e) =>
                setForm({ ...form, location: { ...form.location, neighborhood: e.target.value } })
              }
            />
          </div>
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="ae-title-doc">
            Title Document
          </label>
          <select
            id="ae-title-doc"
            className="select"
            value={form.specs.titleDocument}
            onChange={(e) => setForm({ ...form, specs: { ...form.specs, titleDocument: e.target.value } })}
          >
            {TITLE_DOCUMENTS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="ae-yt">
            YouTube Video URL (leave blank to remove)
          </label>
          <input
            id="ae-yt"
            className="input"
            value={ytUrl}
            onChange={(e) => {
              setYtUrl(e.target.value);
              setYtError("");
            }}
            placeholder="https://youtu.be/..."
          />
          {ytError && <span className="field-error">{ytError}</span>}
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="ae-desc">
            Description
          </label>
          <textarea
            id="ae-desc"
            className="textarea"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, paddingTop: 8 }}>
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Save Changes
          </button>
        </div>
      </form>
    </Modal>
  );
}
