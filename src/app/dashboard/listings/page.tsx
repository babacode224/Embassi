"use client";

// M44 — Seller Listings Manager & Lifecycle Dashboard

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Plus, Eye, Edit3, Trash2 } from "lucide-react";
import { useEmbassi } from "@/lib/store";
import type { ListingStatus } from "@/types/property";
import { formatMoney } from "@/lib/format";
import { getListingHref } from "@/lib/seo";
import { StatusPill, EmptyState } from "@/components/ui/Primitives";
import { MAX_PHOTOS } from "@/data/reference";

const TABS: { key: "ALL" | ListingStatus; label: string }[] = [
  { key: "ALL", label: "All" },
  { key: "ACTIVE", label: "Active" },
  { key: "PENDING_REVIEW", label: "Pending Review" },
  { key: "DRAFT", label: "Drafts" },
  { key: "UNDER_OFFER", label: "Under Offer" },
  { key: "SOLD", label: "Sold" },
  { key: "CHANGES_REQUESTED", label: "Needs Changes" },
];

function SellerListingsContent() {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get("tab") as "ALL" | ListingStatus) || "ALL";
  const [tab, setTab] = useState<"ALL" | ListingStatus>(initialTab);
  const { listings, currentUserId, activeRole, displayCurrency, updateListingStatus, deleteListing, showToast } =
    useEmbassi();

  const mine = activeRole === "ADMIN" ? listings : listings.filter((l) => l.sellerId === currentUserId);
  const visible = tab === "ALL" ? mine : mine.filter((l) => l.status === tab);

  const totalViews = mine.reduce((acc, l) => acc + l.viewsCount, 0);
  const totalLeads = mine.reduce((acc, l) => acc + l.inquiriesCount + l.whatsappClicks, 0);
  const activeCount = mine.filter((l) => l.status === "ACTIVE").length;
  const videoCount = mine.filter((l) => Boolean(l.video)).length;

  return (
    <div className="container" style={{ paddingBottom: 48 }}>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Seller Dashboard</h1>
          <p className="page-subtitle">
            Manage your property inventory, photo galleries, video tours, and lifecycle statuses.
          </p>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link href="/dashboard/inquiries" className="btn btn-outline btn-sm">
            Lead Inbox
          </Link>
          <Link href="/list-property" className="btn btn-primary btn-sm">
            <Plus size={15} /> New Listing
          </Link>
        </div>
      </div>

      <div className="kpi-row">
        <div className="kpi-card">
          <div className="kpi-label">Active Listings</div>
          <div className="kpi-value">{activeCount}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Total Views</div>
          <div className="kpi-value">{totalViews.toLocaleString("en-US")}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Inquiries & WhatsApp</div>
          <div className="kpi-value">{totalLeads}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">With Video Tour</div>
          <div className="kpi-value">{videoCount}</div>
        </div>
      </div>

      <div className="tabs-bar" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            className={`tab-btn ${tab === t.key ? "active" : ""}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState
          title="No listings in this tab"
          description="Create a new property listing with up to 20 photos and an optional YouTube walkthrough."
          action={
            <Link href="/list-property" className="btn btn-primary">
              List a Property
            </Link>
          }
        />
      ) : (
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Status</th>
                <th>Price</th>
                <th>Media</th>
                <th>Views / Leads</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 220 }}>
                      <img
                        src={item.photos[0]?.url ?? "/images/duplex-ext.jpg"}
                        alt=""
                        style={{ width: 64, height: 48, objectFit: "cover", borderRadius: 6, flexShrink: 0 }}
                      />
                      <div>
                        <div style={{ fontWeight: 600 }}>{item.title || "Untitled Draft"}</div>
                        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                          #{item.shortId} · {item.location.neighborhood}, {item.location.state}
                        </div>
                        {item.rejectionReason && (
                          <div style={{ fontSize: 12, color: "var(--status-danger)", marginTop: 2 }}>
                            Note: {item.rejectionReason}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td><StatusPill status={item.status} /></td>
                  <td className="tabular" style={{ fontWeight: 600 }}>
                    {item.priceAmount > 0 ? formatMoney(item.priceAmount, item.currency, displayCurrency) : "—"}
                  </td>
                  <td className="tabular" style={{ fontSize: 12.5 }}>
                    {item.photos.length}/{MAX_PHOTOS} photos
                    {item.video && <div style={{ color: "var(--accent-primary)" }}>+ YouTube Tour</div>}
                  </td>
                  <td className="tabular" style={{ fontSize: 12.5 }}>
                    {item.viewsCount} views · {item.inquiriesCount + item.whatsappClicks} leads
                  </td>
                  <td>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      <Link href={getListingHref(item)} className="btn btn-outline btn-sm" title="View">
                        <Eye size={13} />
                      </Link>
                      <Link href={`/list-property?edit=${item.id}`} className="btn btn-outline btn-sm" title="Edit">
                        <Edit3 size={13} />
                      </Link>
                      {item.status === "ACTIVE" && (
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => {
                            updateListingStatus(item.id, "UNDER_OFFER");
                            showToast(`#${item.shortId} marked Under Offer`);
                          }}
                        >
                          Under Offer
                        </button>
                      )}
                      {(item.status === "ACTIVE" || item.status === "UNDER_OFFER") && (
                        <button
                          type="button"
                          className="btn btn-dark btn-sm"
                          onClick={() => {
                            updateListingStatus(item.id, "SOLD");
                            showToast(`#${item.shortId} marked Sold`, { tone: "success" });
                          }}
                        >
                          Mark Sold
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ color: "var(--status-danger)" }}
                        onClick={() => {
                          deleteListing(item.id);
                          showToast(`Deleted #${item.shortId}`);
                        }}
                        aria-label="Delete listing"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function SellerListingsPage() {
  return (
    <Suspense fallback={<div className="container"><div className="skeleton" style={{ height: 320, marginTop: 40 }} /></div>}>
      <SellerListingsContent />
    </Suspense>
  );
}
