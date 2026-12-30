"use client";

// M47 & M48 — Admin Moderation Queue, KYC Verification, Reports Triage, Taxonomy & Audit Log

import React, { useState } from "react";
import Link from "next/link";
import { Check, X, RotateCcw, ExternalLink, AlertTriangle } from "lucide-react";
import { useEmbassi } from "@/lib/store";
import { MODERATION_TEMPLATES, MAX_PHOTOS } from "@/data/reference";
import { CATEGORIES } from "@/data/taxonomy";
import { formatMoney, formatRelativeDate } from "@/lib/format";
import { getListingHref } from "@/lib/seo";
import { EmptyState, StatusPill } from "@/components/ui/Primitives";

type AdminTab = "moderation" | "kyc" | "reports" | "taxonomy" | "audit";

export default function AdminPage() {
  const {
    listings,
    reports,
    kycRequests,
    auditLogs,
    displayCurrency,
    updateListingStatus,
    resolveReport,
    reviewKyc,
    resetDemoData,
    showToast,
  } = useEmbassi();

  const [tab, setTab] = useState<AdminTab>("moderation");
  const [reasonText, setReasonText] = useState<Record<string, string>>({});

  const pending = listings.filter((l) => l.status === "PENDING_REVIEW");
  const openReports = reports.filter((r) => r.status === "OPEN");
  const pendingKyc = kycRequests.filter((k) => k.status === "PENDING");

  return (
    <div className="container" style={{ paddingBottom: 56 }}>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Admin & Trust Console</h1>
          <p className="page-subtitle">
            Moderate pending listings, verify seller KYC, triage fraud reports, and review audit logs.
          </p>
        </div>
        <button type="button" className="btn btn-outline btn-sm" onClick={resetDemoData}>
          <RotateCcw size={14} /> Reset Demo Data
        </button>
      </div>

      <div className="kpi-row">
        <div className="kpi-card">
          <div className="kpi-label">Pending Review</div>
          <div className="kpi-value">{pending.length}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Open Reports</div>
          <div className="kpi-value">{openReports.length}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Pending KYC</div>
          <div className="kpi-value">{pendingKyc.length}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Total Listings</div>
          <div className="kpi-value">{listings.length}</div>
        </div>
      </div>

      <div className="tabs-bar" role="tablist">
        <button type="button" className={`tab-btn ${tab === "moderation" ? "active" : ""}`} onClick={() => setTab("moderation")}>
          Moderation Queue ({pending.length})
        </button>
        <button type="button" className={`tab-btn ${tab === "kyc" ? "active" : ""}`} onClick={() => setTab("kyc")}>
          Seller KYC ({pendingKyc.length})
        </button>
        <button type="button" className={`tab-btn ${tab === "reports" ? "active" : ""}`} onClick={() => setTab("reports")}>
          Reports ({openReports.length})
        </button>
        <button type="button" className={`tab-btn ${tab === "taxonomy" ? "active" : ""}`} onClick={() => setTab("taxonomy")}>
          Taxonomy
        </button>
        <button type="button" className={`tab-btn ${tab === "audit" ? "active" : ""}`} onClick={() => setTab("audit")}>
          Audit Log ({auditLogs.length})
        </button>
      </div>

      {tab === "moderation" && (
        pending.length === 0 ? (
          <EmptyState
            title="Moderation queue is clear"
            description="Every submitted listing has been reviewed. Submit a new listing via /list-property to test moderation."
          />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {pending.map((item) => {
              const priceSuspicious = item.priceAmount > 0 && item.priceAmount < 1_000_000;
              return (
                <div key={item.id} className="surface-card">
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
                    <div style={{ flex: "0 0 220px" }}>
                      <img
                        src={item.photos[0]?.url ?? "/images/duplex-ext.jpg"}
                        alt={item.title}
                        style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: 6 }}
                      />
                      <div style={{ display: "flex", gap: 4, marginTop: 6 }}>
                        {item.photos.slice(1, 4).map((p) => (
                          <img
                            key={p.id}
                            src={p.url}
                            alt=""
                            style={{ width: 68, height: 48, objectFit: "cover", borderRadius: 4 }}
                          />
                        ))}
                      </div>
                    </div>

                    <div style={{ flex: 1, minWidth: 260 }}>
                      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
                        <StatusPill status={item.status} />
                        <span className="tabular" style={{ fontSize: 12.5, color: "var(--text-muted)" }}>
                          #{item.shortId} · {item.photos.length}/{MAX_PHOTOS} photos
                          {item.video ? " · YouTube Video" : ""}
                        </span>
                        {priceSuspicious && (
                          <span className="status-pill pill-danger" style={{ display: "inline-flex", gap: 4 }}>
                            <AlertTriangle size={12} /> Price anomaly flag
                          </span>
                        )}
                      </div>

                      <h2 style={{ fontSize: 18, fontWeight: 600, marginTop: 8 }}>{item.title}</h2>
                      <p className="tabular" style={{ fontSize: 16, fontWeight: 700, marginTop: 4 }}>
                        {formatMoney(item.priceAmount, item.currency, displayCurrency)} ·{" "}
                        <span style={{ fontWeight: 400, fontSize: 13.5, color: "var(--text-secondary)" }}>
                          {item.location.neighborhood}, {item.location.state} · {item.specs.titleDocument}
                        </span>
                      </p>
                      <p style={{ fontSize: 13.5, color: "var(--text-secondary)", marginTop: 8, lineHeight: 1.55 }}>
                        {item.description}
                      </p>

                      <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
                        <select
                          className="select"
                          style={{ fontSize: 13 }}
                          value={reasonText[item.id] ?? ""}
                          onChange={(e) =>
                            setReasonText((prev) => ({ ...prev, [item.id]: e.target.value }))
                          }
                        >
                          <option value="">Select templated feedback (if requesting changes / rejecting)…</option>
                          {MODERATION_TEMPLATES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>

                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => {
                              updateListingStatus(item.id, "ACTIVE");
                              showToast(`Approved #${item.shortId} — now live!`, { tone: "success" });
                            }}
                          >
                            <Check size={14} /> Approve & Publish
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => {
                              updateListingStatus(
                                item.id,
                                "CHANGES_REQUESTED",
                                reasonText[item.id] || MODERATION_TEMPLATES[0]
                              );
                              showToast(`Requested changes on #${item.shortId}`, { tone: "warning" });
                            }}
                          >
                            Request Changes
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => {
                              updateListingStatus(
                                item.id,
                                "REJECTED",
                                reasonText[item.id] || "Did not meet EMBASSI listing standards."
                              );
                              showToast(`Rejected #${item.shortId}`, { tone: "error" });
                            }}
                          >
                            <X size={14} /> Reject
                          </button>
                          <Link href={getListingHref(item)} className="btn btn-ghost btn-sm">
                            Preview PDP <ExternalLink size={13} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )
      )}

      {tab === "kyc" && (
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Seller</th>
                <th>Document</th>
                <th>Status</th>
                <th>Note</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {kycRequests.map((k) => (
                <tr key={k.id}>
                  <td><strong>{k.sellerName}</strong></td>
                  <td>{k.documentType}</td>
                  <td><span className={`status-pill ${k.status === "APPROVED" ? "pill-success" : k.status === "REJECTED" ? "pill-danger" : "pill-warning"}`}>{k.status}</span></td>
                  <td style={{ fontSize: 13, color: "var(--text-secondary)" }}>{k.note ?? "—"}</td>
                  <td>
                    {k.status === "PENDING" ? (
                      <div style={{ display: "flex", gap: 6 }}>
                        <button type="button" className="btn btn-primary btn-sm" onClick={() => { reviewKyc(k.id, "APPROVED"); showToast(`${k.sellerName} upgraded to Tier 2`, { tone: "success" }); }}>
                          Approve Tier 2
                        </button>
                        <button type="button" className="btn btn-danger btn-sm" onClick={() => reviewKyc(k.id, "REJECTED")}>
                          Reject
                        </button>
                      </div>
                    ) : "Completed"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "reports" && (
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Listing</th>
                <th>Reason</th>
                <th>Details</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r.id}>
                  <td>
                    <strong>#{r.listingShortId}</strong>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{r.listingTitle}</div>
                  </td>
                  <td>{r.reason}</td>
                  <td style={{ fontSize: 13, maxWidth: 280 }}>{r.details}</td>
                  <td><span className={`status-pill ${r.status === "OPEN" ? "pill-danger" : "pill-neutral"}`}>{r.status}</span></td>
                  <td>
                    {r.status === "OPEN" ? (
                      <div style={{ display: "flex", gap: 6 }}>
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => resolveReport(r.id, "RESOLVED")}>
                          Resolve
                        </button>
                        <button type="button" className="btn btn-ghost btn-sm" onClick={() => resolveReport(r.id, "DISMISSED")}>
                          Dismiss
                        </button>
                      </div>
                    ) : "Closed"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "taxonomy" && (
        <div className="property-grid">
          {CATEGORIES.map((c) => (
            <div key={c.slug} className="surface-card">
              <h3 style={{ fontSize: 16, fontWeight: 600 }}>{c.label}</h3>
              <p style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 4 }}>{c.description}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
                {c.subtypes.map((s) => (
                  <span key={s} className="chip-filter">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "audit" && (
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Time</th>
                <th>Actor</th>
                <th>Action</th>
                <th>Target</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              {auditLogs.map((a) => (
                <tr key={a.id}>
                  <td style={{ whiteSpace: "nowrap", fontSize: 12.5, color: "var(--text-muted)" }}>{formatRelativeDate(a.createdAt)}</td>
                  <td style={{ fontWeight: 600 }}>{a.actorName}</td>
                  <td><span className="status-pill pill-neutral">{a.action}</span></td>
                  <td className="tabular">{a.target}</td>
                  <td style={{ fontSize: 13, color: "var(--text-secondary)" }}>{a.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
