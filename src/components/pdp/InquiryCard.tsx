"use client";

// M33 & M45 — Sticky Seller Card, WhatsApp Deep Link, Anti-Scraping Phone Reveal & Inspection Modal

import React, { useState } from "react";
import { Calendar, MessageCircle, Phone, Flag, Clock } from "lucide-react";
import type { Listing, SellerProfile } from "@/types/property";
import { buildWhatsAppUrl } from "@/lib/format";
import { useEmbassi } from "@/lib/store";
import { Modal, VerifiedBadge } from "@/components/ui/Primitives";
import { ReportModal } from "@/components/property/ReportModal";

export function InquiryCard({
  listing,
  seller,
}: {
  listing: Listing;
  seller?: SellerProfile;
}) {
  const { recordWhatsAppClick, submitInquiry } = useEmbassi();
  const [phoneRevealed, setPhoneRevealed] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState<"INSPECTION" | "MESSAGE">("INSPECTION");

  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("2027-01-05");
  const [preferredSlot, setPreferredSlot] = useState<
    "Morning (9–12)" | "Afternoon (12–3)" | "Late Afternoon (3–6)"
  >("Morning (9–12)");
  const [inspectionMode, setInspectionMode] = useState<"In-Person" | "Video Walkthrough">(
    "In-Person"
  );
  const [message, setMessage] = useState(
    `Hello, I'm interested in ${listing.title} (Ref #${listing.shortId}). Is it still available for inspection?`
  );

  const isSold = listing.status === "SOLD";
  const contactName = listing.submitter?.fullName ?? seller?.fullName ?? "EMBASSI Listings Team";
  const contactCompany = listing.submitter?.companyName ?? seller?.agencyName;
  const contactInitials = contactName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const sellerPhone = listing.submitter?.phoneE164 ?? seller?.phoneE164 ?? "+2348035550142";
  const waHref = buildWhatsAppUrl(
    sellerPhone,
    listing,
    typeof window !== "undefined" ? window.location.origin : ""
  );

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!buyerName.trim() || !buyerEmail.trim() || !buyerPhone.trim()) return;
    submitInquiry({
      listingId: listing.id,
      listingShortId: listing.shortId,
      listingTitle: listing.title,
      sellerId: listing.sellerId,
      type: inquiryType,
      buyerName: buyerName.trim(),
      buyerEmail: buyerEmail.trim(),
      buyerPhone: buyerPhone.trim(),
      message: message.trim(),
      preferredDate: inquiryType === "INSPECTION" ? preferredDate : undefined,
      preferredSlot: inquiryType === "INSPECTION" ? preferredSlot : undefined,
      inspectionMode: inquiryType === "INSPECTION" ? inspectionMode : undefined,
    });
    setModalOpen(false);
  }

  return (
    <>
      <div className="inquiry-sticky-card">
        <div className="seller-row">
          <div className="avatar-circle">{contactInitials || "EM"}</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 600, fontSize: 15, display: "block" }}>
              {contactName}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6, marginTop: 2 }}>
              <VerifiedBadge tier={listing.verificationTier} />
              {contactCompany && (
                <span style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>
                  {listing.verificationTier > 0 ? "· " : ""}
                  {contactCompany}
                </span>
              )}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                fontSize: 12,
                color: "var(--text-muted)",
                marginTop: 3,
              }}
            >
              <Clock size={12} /> EMBASSI verified contact desk
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {isSold ? (
            <div
              className="surface-card"
              style={{ background: "var(--bg-subtle)", textAlign: "center", fontSize: 13.5, fontWeight: 500 }}
            >
              This property has been sold. Browse similar active listings below.
            </div>
          ) : (
            <>
              <button
                type="button"
                className="btn btn-primary btn-lg btn-block"
                onClick={() => {
                  setInquiryType("INSPECTION");
                  setModalOpen(true);
                }}
              >
                <Calendar size={16} /> Schedule Inspection
              </button>

              {listing.contactPreferences.allowWhatsApp && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-lg btn-block"
                  onClick={() => recordWhatsAppClick(listing.id)}
                >
                  <MessageCircle size={16} /> Message on WhatsApp
                </a>
              )}

              {listing.contactPreferences.allowCalls && (
                phoneRevealed ? (
                  <a
                    href={`tel:${sellerPhone}`}
                    className="btn btn-outline btn-lg btn-block tabular"
                  >
                    <Phone size={16} /> {sellerPhone}
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn-outline btn-lg btn-block"
                    onClick={() => setPhoneRevealed(true)}
                  >
                    <Phone size={16} /> Reveal Phone Number
                  </button>
                )
              )}

              <button
                type="button"
                className="btn btn-ghost btn-sm btn-block"
                onClick={() => {
                  setInquiryType("MESSAGE");
                  setModalOpen(true);
                }}
              >
                Send written inquiry
              </button>
            </>
          )}
        </div>

        <div className="safety-note">
          <strong>Buyer Safety:</strong> Never transfer deposits or inspection fees before
          physically inspecting the property and verifying title documents independently.
        </div>

        <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, color: "var(--text-muted)" }}>
          <span className="tabular">Ref #{listing.shortId}</span>
          <button
            type="button"
            onClick={() => setReportOpen(true)}
            style={{
              border: "none",
              background: "transparent",
              color: "var(--text-muted)",
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              fontSize: 12,
            }}
          >
            <Flag size={12} /> Report listing
          </button>
        </div>
      </div>

      {/* Mobile Sticky Bottom Conversion Bar */}
      {!isSold && (
        <div className="mobile-pdp-bar">
          <button
            type="button"
            className="btn btn-outline"
            style={{ flex: 1 }}
            onClick={() => setPhoneRevealed(true)}
          >
            <Phone size={15} /> {phoneRevealed ? sellerPhone.slice(-6) : "Call"}
          </button>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            style={{ flex: 1 }}
            onClick={() => recordWhatsAppClick(listing.id)}
          >
            <MessageCircle size={15} /> WhatsApp
          </a>
          <button
            type="button"
            className="btn btn-primary"
            style={{ flex: 1.4 }}
            onClick={() => {
              setInquiryType("INSPECTION");
              setModalOpen(true);
            }}
          >
            Inspect
          </button>
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={inquiryType === "INSPECTION" ? "Schedule Property Inspection" : "Send Written Inquiry"}
        subtitle={`${listing.title} · Ref #${listing.shortId}`}
      >
        <form onSubmit={handleSend} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {inquiryType === "INSPECTION" && (
            <>
              <div className="form-grid-2">
                <div className="field-group">
                  <label className="field-label" htmlFor="inq-date">
                    Preferred Date
                  </label>
                  <input
                    id="inq-date"
                    type="date"
                    className="input"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label" htmlFor="inq-slot">
                    Time Slot
                  </label>
                  <select
                    id="inq-slot"
                    className="select"
                    value={preferredSlot}
                    onChange={(e) =>
                      setPreferredSlot(e.target.value as typeof preferredSlot)
                    }
                  >
                    <option value="Morning (9–12)">Morning (9–12)</option>
                    <option value="Afternoon (12–3)">Afternoon (12–3)</option>
                    <option value="Late Afternoon (3–6)">Late Afternoon (3–6)</option>
                  </select>
                </div>
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="inq-mode">
                  Inspection Mode
                </label>
                <select
                  id="inq-mode"
                  className="select"
                  value={inspectionMode}
                  onChange={(e) => setInspectionMode(e.target.value as typeof inspectionMode)}
                >
                  <option value="In-Person">In-Person Viewing</option>
                  <option value="Video Walkthrough">Live Video Walkthrough</option>
                </select>
              </div>
            </>
          )}

          <div className="field-group">
            <label className="field-label" htmlFor="inq-name">
              Full Name
            </label>
            <input
              id="inq-name"
              className="input"
              required
              value={buyerName}
              onChange={(e) => setBuyerName(e.target.value)}
              placeholder="e.g. Chidi Nwosu"
            />
          </div>

          <div className="form-grid-2">
            <div className="field-group">
              <label className="field-label" htmlFor="inq-email">
                Email
              </label>
              <input
                id="inq-email"
                type="email"
                className="input"
                required
                value={buyerEmail}
                onChange={(e) => setBuyerEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <div className="field-group">
              <label className="field-label" htmlFor="inq-phone">
                Phone / WhatsApp
              </label>
              <input
                id="inq-phone"
                className="input"
                required
                value={buyerPhone}
                onChange={(e) => setBuyerPhone(e.target.value)}
                placeholder="+2348035550100"
              />
            </div>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="inq-msg">
              Message
            </label>
            <textarea
              id="inq-msg"
              className="textarea"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-lg btn-block">
            {inquiryType === "INSPECTION" ? "Confirm Inspection Request" : "Send Inquiry"}
          </button>
        </form>
      </Modal>

      <ReportModal open={reportOpen} onClose={() => setReportOpen(false)} listing={listing} />
    </>
  );
}
