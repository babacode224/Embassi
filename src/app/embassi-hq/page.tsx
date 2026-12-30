"use client";

// Separate Hidden Admin Backend Portal (/embassi-hq)
// NOT linked anywhere on the public front-facing website.

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Bell,
  Phone,
  MessageCircle,
  Mail,
  Check,
  Eye,
  EyeOff,
  Edit3,
  Trash2,
  ExternalLink,
  LogOut,
  Search,
  RotateCcw,
  Shield,
  Send,
  X,
  Calendar,
  AlertTriangle,
} from "lucide-react";
import { useEmbassi } from "@/lib/store";
import { formatMoney, formatRelativeDate } from "@/lib/format";
import { getListingHref } from "@/lib/seo";
import { StatusPill, EmptyState } from "@/components/ui/Primitives";
import { AdminEditModal } from "@/components/admin/AdminEditModal";
import { PhotoLightbox } from "@/components/media/PhotoLightbox";
import { YouTubeTourPlayer } from "@/components/media/YouTubeTourPlayer";
import type { Listing, ListingPhoto } from "@/types/property";

type HqTab = "submissions" | "listings" | "inquiries" | "reports" | "audit";

export default function EmbassiHqPage() {
  const {
    listings,
    inquiries,
    reports,
    notifications,
    auditLogs,
    unreadNotificationsCount,
    displayCurrency,
    updateListing,
    updateListingStatus,
    setListingVerification,
    addAdminNote,
    markSubmissionRead,
    markAllNotificationsRead,
    deleteListing,
    updateInquiryStatus,
    resolveReport,
    resetDemoData,
    showToast,
  } = useEmbassi();

  // Auth gate backed by /api/admin-auth HttpOnly cookie
  const [authChecking, setAuthChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard UI state
  const [tab, setTab] = useState<HqTab>("submissions");
  const [query, setQuery] = useState("");
  const [listingStatusFilter, setListingStatusFilter] = useState("ALL");
  const [notifOpen, setNotifOpen] = useState(false);
  const [editing, setEditing] = useState<Listing | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [lightboxPhotos, setLightboxPhotos] = useState<{ photos: ListingPhoto[]; index: number } | null>(null);

  useEffect(() => {
    fetch("/api/admin-auth")
      .then((r) => r.json())
      .then((d: { authenticated?: boolean }) => setAuthenticated(Boolean(d.authenticated)))
      .catch(() => setAuthenticated(false))
      .finally(() => setAuthChecking(false));
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        setLoginError(err.error || "Invalid credentials.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
      showToast("Signed in to EMBASSI HQ", { tone: "success" });
    } catch {
      setLoginError("Could not reach authentication endpoint.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin-auth", { method: "DELETE" });
    setAuthenticated(false);
  }

  const q = query.trim().toLowerCase();
  const matchesQuery = (l: Listing) => {
    if (!q) return true;
    const hay = `${l.shortId} ${l.title} ${l.location.state} ${l.location.neighborhood} ${l.submitter?.fullName ?? ""} ${l.submitter?.companyName ?? ""} ${l.submitter?.email ?? ""} ${l.submitter?.phoneE164 ?? ""}`.toLowerCase();
    return hay.includes(q);
  };

  const submissions = useMemo(
    () =>
      listings.filter(
        (l) =>
          (l.status === "SUBMITTED" || l.status === "CONTACTED" || l.status === "NEEDS_INFO") &&
          matchesQuery(l)
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [listings, q]
  );

  const managedListings = useMemo(
    () =>
      listings.filter((l) => {
        if (l.status === "SUBMITTED" || l.status === "CONTACTED" || l.status === "NEEDS_INFO")
          return false;
        if (listingStatusFilter !== "ALL" && l.status !== listingStatusFilter) return false;
        return matchesQuery(l);
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [listings, listingStatusFilter, q]
  );

  const liveCount = listings.filter((l) => l.status === "ACTIVE" || l.status === "UNDER_OFFER").length;
  const hiddenCount = listings.filter((l) => l.status === "HIDDEN").length;
  const totalSubmissionsCount = listings.filter(
    (l) => l.status === "SUBMITTED" || l.status === "CONTACTED" || l.status === "NEEDS_INFO"
  ).length;
  const unreadSubmissionsCount = listings.filter((l) => l.isUnreadSubmission).length;
  const openReportsCount = reports.filter((r) => r.status === "OPEN").length;

  function buildOwnerWhatsApp(l: Listing) {
    const phone = (l.submitter?.phoneE164 ?? "+2348035550142").replace(/[^0-9]/g, "");
    const name = l.submitter?.fullName ?? "there";
    const text = `Hello ${name}, this is the EMBASSI team following up on your property submission "${l.title}" (Ref #${l.shortId}). Could we confirm availability and title document details before publishing it live?`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  }

  function handleSaveNote(listingId: string) {
    const text = noteDrafts[listingId]?.trim();
    if (!text) return;
    addAdminNote(listingId, text);
    setNoteDrafts((p) => ({ ...p, [listingId]: "" }));
    showToast("Internal query note logged", { tone: "success" });
  }

  function handleConfirmDelete(l: Listing) {
    if (window.confirm(`Permanently delete #${l.shortId} ("${l.title}")? This cannot be undone.`)) {
      deleteListing(l.id);
      showToast(`Deleted #${l.shortId}`, { tone: "default" });
    }
  }

  if (authChecking) {
    return (
      <div className="hq-login-wrap">
        <div style={{ fontSize: 14, color: "var(--text-secondary)" }}>Checking HQ session…</div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="hq-login-wrap">
        <div className="hq-login-card">
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
            <span
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                background: "#141413",
                color: "#fafaf8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Shield size={18} />
            </span>
            <div>
              <h1 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 600 }}>
                EMBASSI HQ
              </h1>
              <p style={{ fontSize: 12, color: "var(--text-muted)" }}>
                Private Admin Backend
              </p>
            </div>
          </div>

          <form onSubmit={(e) => void handleLogin(e)} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="field-group">
              <label className="field-label" htmlFor="hq-email">
                Admin Email
              </label>
              <input
                id="hq-email"
                type="email"
                className="input"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@embassi.ng"
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="hq-pass">
                Password
              </label>
              <input
                id="hq-pass"
                type="password"
                className="input"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
              />
            </div>

            {loginError && (
              <div className="field-error" role="alert">
                {loginError}
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loggingIn}>
              {loggingIn ? "Signing in…" : "Enter Admin Dashboard"}
            </button>
          </form>

          <p className="field-hint" style={{ marginTop: 18, textAlign: "center" }}>
            Configure <code>EMBASSI_ADMIN_EMAIL</code> &amp; <code>EMBASSI_ADMIN_PASSWORD</code> in
            Vercel Environment Variables.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="hq-shell">
      {/* Separate Private Topbar */}
      <header className="hq-topbar">
        <div className="hq-topbar-inner">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="hq-brand">EMBASSI</span>
            <span className="hq-pill">Private HQ</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, position: "relative" }}>
            <button
              type="button"
              className="hq-bell-btn"
              onClick={() => setNotifOpen((o) => !o)}
              aria-label="Notifications"
            >
              <Bell size={18} />
              {unreadNotificationsCount > 0 && (
                <span className="hq-bell-dot">{unreadNotificationsCount}</span>
              )}
            </button>

            {notifOpen && (
              <div className="hq-notif-popover">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 14px",
                    borderBottom: "1px solid var(--border-hairline)",
                  }}
                >
                  <strong style={{ fontSize: 13.5 }}>
                    Notifications ({unreadNotificationsCount} unread)
                  </strong>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ height: 26, fontSize: 12 }}
                    onClick={() => {
                      markAllNotificationsRead();
                      setNotifOpen(false);
                    }}
                  >
                    Mark all read
                  </button>
                </div>
                <div style={{ maxHeight: 320, overflowY: "auto" }}>
                  {notifications.length === 0 ? (
                    <div style={{ padding: 20, fontSize: 13, color: "var(--text-muted)", textAlign: "center" }}>
                      No notifications yet.
                    </div>
                  ) : (
                    notifications.slice(0, 12).map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          setNotifOpen(false);
                          if (n.type === "NEW_SUBMISSION") {
                            markSubmissionRead(n.targetId);
                            setTab("submissions");
                          } else if (n.type === "NEW_INQUIRY") {
                            setTab("inquiries");
                          } else {
                            setTab("reports");
                          }
                        }}
                        style={{
                          width: "100%",
                          textAlign: "left",
                          padding: "12px 14px",
                          border: "none",
                          borderBottom: "1px solid var(--border-hairline)",
                          background: n.read ? "#fff" : "var(--accent-tint)",
                          display: "block",
                        }}
                      >
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{n.title}</div>
                        <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 2 }}>
                          {n.message}
                        </div>
                        <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 3 }}>
                          {formatRelativeDate(n.createdAt)}
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}

            <Link
              href="/"
              target="_blank"
              className="btn btn-sm"
              style={{
                background: "rgba(255,255,255,0.1)",
                color: "#fafaf8",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <ExternalLink size={13} /> Storefront
            </Link>

            <button
              type="button"
              className="btn btn-sm"
              style={{ background: "transparent", color: "rgba(255,255,255,0.78)" }}
              onClick={() => void handleLogout()}
            >
              <LogOut size={14} /> <span className="sr-only">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="container" style={{ maxWidth: 1380, paddingBottom: 60 }}>
        <div className="page-header-row">
          <div>
            <h1 className="page-title">Admin Command Center</h1>
            <p className="page-subtitle">
              Review incoming property submissions, contact owners, push listings live, hide, edit,
              query, or delete anything on EMBASSI.
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <Link href="/modules" className="btn btn-outline btn-sm">
              50 Modules
            </Link>
            <Link href="/docs" className="btn btn-outline btn-sm">
              Docs &amp; SQL
            </Link>
            <button type="button" className="btn btn-outline btn-sm" onClick={resetDemoData}>
              <RotateCcw size={13} /> Reset Demo
            </button>
          </div>
        </div>

        {/* Live New Submission Alert Banner */}
        {unreadSubmissionsCount > 0 && (
          <div className="hq-alert-banner" role="alert">
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, fontWeight: 500 }}>
              <Bell size={18} />
              <span>
                <strong>
                  {unreadSubmissionsCount} new property submission
                  {unreadSubmissionsCount === 1 ? "" : "s"}
                </strong>{" "}
                just dropped and await your review before going live.
              </span>
            </div>
            <button
              type="button"
              className="btn btn-dark btn-sm"
              onClick={() => setTab("submissions")}
            >
              Review Inbox
            </button>
          </div>
        )}

        {/* KPI Strip */}
        <div className="kpi-row">
          <div className="kpi-card">
            <div className="kpi-label">Submissions Inbox</div>
            <div className="kpi-value" style={{ color: totalSubmissionsCount ? "#9a5b13" : undefined }}>
              {totalSubmissionsCount}
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Live Listings</div>
            <div className="kpi-value" style={{ color: "var(--accent-primary)" }}>
              {liveCount}
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Hidden / Delisted</div>
            <div className="kpi-value">{hiddenCount}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Buyer Inquiries</div>
            <div className="kpi-value">{inquiries.length}</div>
          </div>
        </div>

        {/* Global Search / Query Bar */}
        <div style={{ position: "relative", marginBottom: 18 }}>
          <Search
            size={16}
            color="var(--text-muted)"
            style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}
          />
          <input
            className="input"
            style={{ paddingLeft: 38 }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Query by Ref #EMxxxx, owner name, company, phone, email, title, or location…"
          />
        </div>

        {/* Navigation Tabs */}
        <div className="tabs-bar" role="tablist">
          <button
            type="button"
            className={`tab-btn ${tab === "submissions" ? "active" : ""}`}
            onClick={() => setTab("submissions")}
          >
            Submissions Inbox ({submissions.length})
          </button>
          <button
            type="button"
            className={`tab-btn ${tab === "listings" ? "active" : ""}`}
            onClick={() => setTab("listings")}
          >
            Manage Listings ({managedListings.length})
          </button>
          <button
            type="button"
            className={`tab-btn ${tab === "inquiries" ? "active" : ""}`}
            onClick={() => setTab("inquiries")}
          >
            Buyer Inquiries ({inquiries.length})
          </button>
          <button
            type="button"
            className={`tab-btn ${tab === "reports" ? "active" : ""}`}
            onClick={() => setTab("reports")}
          >
            Reports ({openReportsCount})
          </button>
          <button
            type="button"
            className={`tab-btn ${tab === "audit" ? "active" : ""}`}
            onClick={() => setTab("audit")}
          >
            Audit Log ({auditLogs.length})
          </button>
        </div>

        {/* TAB 1: SUBMISSIONS INBOX */}
        {tab === "submissions" && (
          submissions.length === 0 ? (
            <EmptyState
              title="No pending submissions"
              description="When someone fills the public /list-property form, their full submission and contact info appear here instantly."
              action={
                <Link href="/list-property" target="_blank" className="btn btn-outline">
                  Test Submission Form <ExternalLink size={14} />
                </Link>
              }
            />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {submissions.map((item) => {
                const sub = item.submitter;
                const priceFlag = item.priceAmount > 0 && item.priceAmount < 1_000_000;
                return (
                  <article
                    key={item.id}
                    className={`hq-submission-card ${item.isUnreadSubmission ? "unread" : ""}`}
                  >
                    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 10, marginBottom: 12 }}>
                      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
                        <StatusPill status={item.status} />
                        {item.isUnreadSubmission && (
                          <span className="status-pill pill-danger">Unread</span>
                        )}
                        <span className="tabular" style={{ fontSize: 12.5, color: "var(--text-muted)" }}>
                          #{item.shortId} · {formatRelativeDate(item.createdAt)} · {item.photos.length}/20 photos
                          {item.video ? " · YouTube Tour" : ""}
                        </span>
                        {priceFlag && (
                          <span className="status-pill pill-danger" style={{ display: "inline-flex", gap: 4 }}>
                            <AlertTriangle size={12} /> Low price check
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ color: "var(--status-danger)" }}
                        onClick={() => handleConfirmDelete(item)}
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
                      {/* Left: Media gallery + YouTube */}
                      <div>
                        <button
                          type="button"
                          onClick={() => setLightboxPhotos({ photos: item.photos, index: 0 })}
                          style={{ width: "100%", border: "none", padding: 0, background: "transparent", borderRadius: 8, overflow: "hidden" }}
                        >
                          <img
                            src={item.photos[0]?.url ?? "/images/duplex-ext.jpg"}
                            alt={item.title}
                            style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }}
                          />
                        </button>
                        {item.photos.length > 1 && (
                          <div style={{ display: "flex", gap: 6, marginTop: 8, overflowX: "auto" }}>
                            {item.photos.slice(1, 6).map((p, idx) => (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => setLightboxPhotos({ photos: item.photos, index: idx + 1 })}
                                style={{ flex: "0 0 64px", height: 48, border: "none", padding: 0, borderRadius: 4, overflow: "hidden" }}
                              >
                                <img src={p.url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                              </button>
                            ))}
                          </div>
                        )}
                        {item.video && (
                          <div style={{ marginTop: 12 }}>
                            <YouTubeTourPlayer video={item.video} fallbackPoster={item.photos[0]?.url} />
                          </div>
                        )}
                      </div>

                      {/* Right: Details, Submitter Contact, Notes & Actions */}
                      <div>
                        <h2 style={{ fontSize: 19, fontWeight: 600 }}>{item.title}</h2>
                        <div className="tabular" style={{ fontSize: 18, fontWeight: 700, color: "var(--accent-primary)", marginTop: 4 }}>
                          {formatMoney(item.priceAmount, item.currency, displayCurrency)}
                          {item.isNegotiable && <span style={{ fontSize: 12, fontWeight: 500, color: "var(--text-muted)", marginLeft: 8 }}>Negotiable</span>}
                        </div>
                        <p style={{ fontSize: 13.5, color: "var(--text-secondary)", marginTop: 4 }}>
                          {item.subtype} · {item.location.neighborhood}, {item.location.cityLga}, {item.location.state} ·{" "}
                          {item.specs.titleDocument}
                        </p>
                        <p style={{ fontSize: 13.5, lineHeight: 1.55, marginTop: 10 }}>{item.description}</p>

                        {/* Submitter Contact Box + One-Click Reach Out */}
                        <div className="hq-contact-bar">
                          <div style={{ width: "100%", fontSize: 13 }}>
                            <strong>{sub?.fullName ?? "Unknown Submitter"}</strong>
                            {sub?.companyName ? ` · ${sub.companyName}` : ""} ·{" "}
                            <span style={{ color: "var(--text-muted)" }}>{sub?.role ?? "OWNER"}</span>
                            <div style={{ fontSize: 12.5, color: "var(--text-secondary)", marginTop: 2 }}>
                              {sub?.email} · <span className="tabular">{sub?.phoneE164}</span>
                            </div>
                            {sub?.additionalNotes && (
                              <div style={{ fontSize: 12.5, fontStyle: "italic", color: "var(--text-muted)", marginTop: 4 }}>
                                &ldquo;{sub.additionalNotes}&rdquo;
                              </div>
                            )}
                          </div>

                          {sub?.phoneE164 && (
                            <>
                              <a href={`tel:${sub.phoneE164}`} className="btn btn-outline btn-sm">
                                <Phone size={13} /> Call
                              </a>
                              <a
                                href={buildOwnerWhatsApp(item)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-outline btn-sm"
                              >
                                <MessageCircle size={13} /> WhatsApp
                              </a>
                            </>
                          )}
                          {sub?.email && (
                            <a
                              href={`mailto:${sub.email}?subject=${encodeURIComponent(
                                `EMBASSI Submission #${item.shortId}: ${item.title}`
                              )}`}
                              className="btn btn-outline btn-sm"
                            >
                              <Mail size={13} /> Email
                            </a>
                          )}
                        </div>

                        {/* Internal Admin Query / Notes */}
                        <div style={{ marginTop: 10 }}>
                          <div style={{ display: "flex", gap: 8 }}>
                            <input
                              className="input"
                              style={{ padding: "8px 10px", fontSize: 13 }}
                              placeholder="Log a query or call note (e.g. Requested C of O scan)…"
                              value={noteDrafts[item.id] ?? ""}
                              onChange={(e) =>
                                setNoteDrafts((p) => ({ ...p, [item.id]: e.target.value }))
                              }
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  e.preventDefault();
                                  handleSaveNote(item.id);
                                }
                              }}
                            />
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              style={{ height: 38 }}
                              onClick={() => handleSaveNote(item.id)}
                            >
                              <Send size={13} /> Save Note
                            </button>
                          </div>

                          {(item.adminNotes ?? []).length > 0 && (
                            <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 4 }}>
                              {item.adminNotes!.map((n) => (
                                <div
                                  key={n.id}
                                  style={{
                                    fontSize: 12.5,
                                    padding: "6px 10px",
                                    background: "var(--bg-subtle)",
                                    borderRadius: 4,
                                  }}
                                >
                                  <strong>{n.text}</strong>{" "}
                                  <span style={{ color: "var(--text-muted)" }}>
                                    · {formatRelativeDate(n.createdAt)}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Primary Decision Actions */}
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16 }}>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => {
                              updateListingStatus(item.id, "ACTIVE");
                              showToast(`#${item.shortId} pushed LIVE to EMBASSI storefront!`, {
                                tone: "success",
                              });
                            }}
                          >
                            <Check size={14} /> Push to Live Listing
                          </button>

                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => {
                              updateListingStatus(item.id, "CONTACTED");
                              showToast(`Marked #${item.shortId} as Contacted`);
                            }}
                          >
                            Mark Contacted
                          </button>

                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => {
                              updateListingStatus(item.id, "NEEDS_INFO");
                              showToast(`Marked #${item.shortId} as Needs Info`, { tone: "warning" });
                            }}
                          >
                            Needs Info
                          </button>

                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => setEditing(item)}
                          >
                            <Edit3 size={13} /> Edit
                          </button>

                          <Link
                            href={`${getListingHref(item)}?preview=admin`}
                            target="_blank"
                            className="btn btn-ghost btn-sm"
                          >
                            Preview <ExternalLink size={12} />
                          </Link>

                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => {
                              updateListingStatus(item.id, "REJECTED", "Declined during admin review.");
                              showToast(`Rejected #${item.shortId}`, { tone: "error" });
                            }}
                          >
                            <X size={13} /> Reject
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )
        )}

        {/* TAB 2: MANAGE LIVE / HIDDEN / SOLD LISTINGS */}
        {tab === "listings" && (
          <div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
              {["ALL", "ACTIVE", "UNDER_OFFER", "HIDDEN", "SOLD", "REJECTED"].map((st) => (
                <button
                  key={st}
                  type="button"
                  className={`cat-tab ${listingStatusFilter === st ? "active" : ""}`}
                  style={{ border: "1px solid var(--border-hairline)", fontSize: 12.5, padding: "5px 12px" }}
                  onClick={() => setListingStatusFilter(st)}
                >
                  {st === "ALL" ? "All" : st.replace(/_/g, " ")}
                </button>
              ))}
            </div>

            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Owner / Contact</th>
                    <th>Status</th>
                    <th>Price</th>
                    <th>Badge</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {managedListings.map((l) => (
                    <tr key={l.id}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 220 }}>
                          <img
                            src={l.photos[0]?.url ?? "/images/duplex-ext.jpg"}
                            alt=""
                            style={{ width: 60, height: 45, objectFit: "cover", borderRadius: 5, flexShrink: 0 }}
                          />
                          <div>
                            <div style={{ fontWeight: 600 }}>{l.title}</div>
                            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                              #{l.shortId} · {l.location.neighborhood}, {l.location.state} ·{" "}
                              {l.photos.length}/20 photos{l.video ? " + Video" : ""}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontSize: 12.5, minWidth: 160 }}>
                        <strong>{l.submitter?.fullName ?? "—"}</strong>
                        <div style={{ color: "var(--text-muted)" }}>{l.submitter?.phoneE164 ?? ""}</div>
                      </td>
                      <td>
                        <StatusPill status={l.status} />
                      </td>
                      <td className="tabular" style={{ fontWeight: 600 }}>
                        {formatMoney(l.priceAmount, l.currency, displayCurrency)}
                      </td>
                      <td>
                        <select
                          className="select"
                          style={{ padding: "5px 8px", fontSize: 12, width: "auto" }}
                          value={String(l.verificationTier)}
                          onChange={(e) => {
                            setListingVerification(l.id, Number(e.target.value) as 0 | 1 | 2);
                            showToast(`Updated badge on #${l.shortId}`, { tone: "success" });
                          }}
                          aria-label="Verification tier"
                        >
                          <option value="0">None</option>
                          <option value="1">Verified</option>
                          <option value="2">Verified Title</option>
                        </select>
                      </td>
                      <td>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                          <Link
                            href={`${getListingHref(l)}?preview=admin`}
                            target="_blank"
                            className="btn btn-outline btn-sm"
                            title="Preview"
                          >
                            <Eye size={13} />
                          </Link>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => setEditing(l)}
                            title="Edit / Update"
                          >
                            <Edit3 size={13} /> Edit
                          </button>
                          {l.status === "ACTIVE" || l.status === "UNDER_OFFER" ? (
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={() => {
                                updateListingStatus(l.id, "HIDDEN");
                                showToast(`#${l.shortId} hidden from public storefront`, {
                                  tone: "warning",
                                });
                              }}
                            >
                              <EyeOff size={13} /> Hide
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => {
                                updateListingStatus(l.id, "ACTIVE");
                                showToast(`#${l.shortId} pushed live!`, { tone: "success" });
                              }}
                            >
                              Push Live
                            </button>
                          )}
                          {l.status !== "SOLD" && (
                            <button
                              type="button"
                              className="btn btn-dark btn-sm"
                              onClick={() => {
                                updateListingStatus(l.id, "SOLD");
                                showToast(`#${l.shortId} marked Sold`);
                              }}
                            >
                              Sold
                            </button>
                          )}
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => handleConfirmDelete(l)}
                            title="Delete permanently"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: BUYER INQUIRIES */}
        {tab === "inquiries" && (
          inquiries.length === 0 ? (
            <EmptyState
              title="No buyer inquiries yet"
              description="Messages and inspection requests submitted on live property pages appear here."
            />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {inquiries.map((inq) => (
                <div key={inq.id} className="surface-card">
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8 }}>
                    <div>
                      <strong>{inq.buyerName}</strong>{" "}
                      <span className="status-pill pill-neutral">{inq.type}</span>{" "}
                      <span className={`status-pill ${inq.status === "CONFIRMED" ? "pill-success" : "pill-warning"}`}>
                        {inq.status}
                      </span>
                      <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 3 }}>
                        {inq.listingTitle} (#{inq.listingShortId}) · {inq.buyerEmail} · {inq.buyerPhone}
                      </div>
                    </div>
                    <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
                      {formatRelativeDate(inq.createdAt)}
                    </span>
                  </div>
                  {inq.preferredDate && (
                    <p style={{ fontSize: 13, color: "var(--accent-primary)", marginTop: 8, display: "inline-flex", gap: 6, alignItems: "center" }}>
                      <Calendar size={13} /> {inq.preferredDate} · {inq.preferredSlot} · {inq.inspectionMode}
                    </p>
                  )}
                  <p style={{ fontSize: 14, marginTop: 8 }}>{inq.message}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => updateInquiryStatus(inq.id, "CONFIRMED")}>
                      Confirm
                    </button>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => updateInquiryStatus(inq.id, "RESCHEDULED")}>
                      Reschedule
                    </button>
                    <a href={`tel:${inq.buyerPhone}`} className="btn btn-outline btn-sm">
                      <Phone size={13} /> Call
                    </a>
                    <a
                      href={`https://wa.me/${inq.buyerPhone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                        `Hello ${inq.buyerName}, following up from EMBASSI regarding ${inq.listingTitle} (#${inq.listingShortId}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <MessageCircle size={13} /> WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {/* TAB 4: REPORTS */}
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
                    <td style={{ fontSize: 13 }}>{r.details}</td>
                    <td>
                      <span className={`status-pill ${r.status === "OPEN" ? "pill-danger" : "pill-neutral"}`}>
                        {r.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => {
                            updateListingStatus(r.listingId, "HIDDEN", "Hidden while investigating buyer report.");
                            resolveReport(r.id, "RESOLVED");
                            showToast(`Hid #${r.listingShortId} & resolved report`, { tone: "warning" });
                          }}
                        >
                          Hide Listing
                        </button>
                        {r.status === "OPEN" && (
                          <button type="button" className="btn btn-ghost btn-sm" onClick={() => resolveReport(r.id, "DISMISSED")}>
                            Dismiss
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 5: AUDIT LOG */}
        {tab === "audit" && (
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Actor</th>
                  <th>Action</th>
                  <th>Ref</th>
                  <th>Detail</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map((a) => (
                  <tr key={a.id}>
                    <td style={{ whiteSpace: "nowrap", fontSize: 12.5, color: "var(--text-muted)" }}>
                      {formatRelativeDate(a.createdAt)}
                    </td>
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

      <AdminEditModal
        listing={editing}
        onClose={() => setEditing(null)}
        onSave={(updated) => {
          updateListing(updated);
          showToast(`Updated #${updated.shortId}`, { tone: "success" });
        }}
      />

      <PhotoLightbox
        photos={lightboxPhotos?.photos ?? []}
        openIndex={lightboxPhotos?.index ?? null}
        onClose={() => setLightboxPhotos(null)}
      />
    </div>
  );
}
