"use client";

// M45 — Inquiries & Inspection Lead Inbox (CRM Status Controls & WhatsApp Reply)

import React, { useState } from "react";
import Link from "next/link";
import { Calendar, MessageCircle } from "lucide-react";
import { useEmbassi } from "@/lib/store";
import type { InquiryStatus } from "@/types/property";
import { formatRelativeDate } from "@/lib/format";
import { EmptyState } from "@/components/ui/Primitives";

export default function InquiriesPage() {
  const { inquiries, currentUserId, activeRole, updateInquiryStatus } = useEmbassi();
  const [filter, setFilter] = useState<"ALL" | InquiryStatus>("ALL");

  const scoped =
    activeRole === "ADMIN"
      ? inquiries
      : inquiries.filter((i) => i.sellerId === currentUserId || i.buyerUserId === currentUserId);
  const visible = filter === "ALL" ? scoped : scoped.filter((i) => i.status === filter);

  return (
    <div className="container" style={{ paddingBottom: 48 }}>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Inquiries & Inspections</h1>
          <p className="page-subtitle">
            Track buyer messages, confirm inspection dates, and reply directly via WhatsApp.
          </p>
        </div>
        <Link href="/dashboard/listings" className="btn btn-outline btn-sm">
          ← Seller Listings
        </Link>
      </div>

      <div className="tabs-bar">
        {(["ALL", "NEW", "CONFIRMED", "RESCHEDULED", "DECLINED", "CLOSED"] as const).map((st) => (
          <button
            key={st}
            type="button"
            className={`tab-btn ${filter === st ? "active" : ""}`}
            onClick={() => setFilter(st)}
          >
            {st === "ALL" ? "All" : st.charAt(0) + st.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState
          title="No inquiries yet"
          description="Submit an inspection request on any property page to see it appear immediately in this inbox."
          action={
            <Link href="/properties" className="btn btn-primary">
              Browse Listings
            </Link>
          }
        />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {visible.map((inq) => (
            <div key={inq.id} className="surface-card">
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  gap: 12,
                  marginBottom: 10,
                }}
              >
                <div>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
                    <strong style={{ fontSize: 15.5 }}>{inq.buyerName}</strong>
                    <span
                      className={`status-pill ${
                        inq.status === "CONFIRMED"
                          ? "pill-success"
                          : inq.status === "NEW"
                          ? "pill-warning"
                          : inq.status === "DECLINED"
                          ? "pill-danger"
                          : "pill-neutral"
                      }`}
                    >
                      {inq.status}
                    </span>
                    <span className="status-pill pill-neutral">{inq.type}</span>
                  </div>
                  <p style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 3 }}>
                    For <strong>{inq.listingTitle}</strong> (#{inq.listingShortId}) ·{" "}
                    {inq.buyerEmail} · {inq.buyerPhone}
                  </p>
                </div>
                <span style={{ fontSize: 12.5, color: "var(--text-muted)" }}>
                  {formatRelativeDate(inq.createdAt)}
                </span>
              </div>

              {inq.preferredDate && (
                <p
                  style={{
                    fontSize: 13,
                    color: "var(--accent-primary)",
                    fontWeight: 500,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    marginBottom: 8,
                  }}
                >
                  <Calendar size={14} /> {inq.preferredDate} · {inq.preferredSlot} ·{" "}
                  {inq.inspectionMode}
                </p>
              )}

              <p style={{ fontSize: 14, color: "var(--text-primary)", lineHeight: 1.55, marginBottom: 14 }}>
                {inq.message}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => updateInquiryStatus(inq.id, "CONFIRMED")}
                >
                  Confirm
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => updateInquiryStatus(inq.id, "RESCHEDULED")}
                >
                  Propose New Time
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => updateInquiryStatus(inq.id, "DECLINED")}
                >
                  Decline
                </button>
                <a
                  href={`https://wa.me/${inq.buyerPhone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                    `Hello ${inq.buyerName}, following up on your EMBASSI inquiry for ${inq.listingTitle} (#${inq.listingShortId}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  <MessageCircle size={14} /> Reply on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
