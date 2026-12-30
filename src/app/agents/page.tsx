"use client";

// M43 — Verified Agents & Agencies Directory + Filtered Seller Storefront

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Clock, MapPin } from "lucide-react";
import { useEmbassi } from "@/lib/store";
import { VerifiedBadge } from "@/components/ui/Primitives";
import { PropertyCard } from "@/components/property/PropertyCard";

function AgentsContent() {
  const searchParams = useSearchParams();
  const activeSlug = searchParams.get("seller");
  const { sellers, listings } = useEmbassi();
  const publicSellers = sellers.filter((s) => s.role !== "ADMIN");

  if (activeSlug) {
    const seller = publicSellers.find((s) => s.agencySlug === activeSlug);
    if (seller) {
      const portfolio = listings.filter(
        (l) => l.sellerId === seller.id && (l.status === "ACTIVE" || l.status === "UNDER_OFFER" || l.status === "SOLD")
      );
      return (
        <div className="container" style={{ paddingBottom: 48 }}>
          <div style={{ paddingTop: 28, marginBottom: 24 }}>
            <Link href="/agents" style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>
              ← All Verified Agents
            </Link>
          </div>
          <div className="surface-card" style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center", marginBottom: 32 }}>
            <div className="avatar-circle" style={{ width: 64, height: 64, fontSize: 20 }}>
              {seller.avatarInitials}
            </div>
            <div style={{ flex: 1, minWidth: 240 }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
                <h1 className="page-title" style={{ fontSize: 28 }}>{seller.agencyName || seller.fullName}</h1>
                <VerifiedBadge tier={seller.verificationTier} />
              </div>
              <p style={{ fontSize: 13.5, color: "var(--text-secondary)", marginTop: 4 }}>
                {seller.fullName} · {seller.sellerType} · {seller.city} · Replies within ~{seller.avgResponseMins} mins
              </p>
              <p style={{ fontSize: 14, marginTop: 10, maxWidth: "66ch", lineHeight: 1.6 }}>{seller.bio}</p>
            </div>
          </div>

          <h2 className="pdp-section-title">Portfolio ({portfolio.length})</h2>
          <div className="property-grid">
            {portfolio.map((item) => (
              <PropertyCard key={item.id} listing={item} />
            ))}
          </div>
        </div>
      );
    }
  }

  return (
    <div className="container" style={{ paddingBottom: 48 }}>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Verified Sellers & Agencies</h1>
          <p className="page-subtitle">
            Browse property owners, licensed agents, and developers listing on EMBASSI.
          </p>
        </div>
      </div>

      <div className="property-grid">
        {publicSellers.map((seller) => {
          const activeCount = listings.filter(
            (l) => l.sellerId === seller.id && (l.status === "ACTIVE" || l.status === "UNDER_OFFER")
          ).length;
          return (
            <Link
              key={seller.id}
              href={`/agents?seller=${seller.agencySlug}`}
              className="surface-card"
              style={{ display: "flex", flexDirection: "column", gap: 14 }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div className="avatar-circle">{seller.avatarInitials}</div>
                <div>
                  <h2 style={{ fontSize: 16, fontWeight: 600 }}>
                    {seller.agencyName || seller.fullName}
                  </h2>
                  <VerifiedBadge tier={seller.verificationTier} />
                </div>
              </div>
              <p style={{ fontSize: 13.5, color: "var(--text-secondary)", lineHeight: 1.55, flex: 1 }}>
                {seller.bio}
              </p>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingTop: 12,
                  borderTop: "1px solid var(--border-hairline)",
                  fontSize: 12.5,
                  color: "var(--text-muted)",
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <MapPin size={12} /> {seller.city}
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <Clock size={12} /> ~{seller.avgResponseMins}m reply
                </span>
                <strong className="tabular" style={{ color: "var(--text-primary)" }}>
                  {activeCount} active
                </strong>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default function AgentsPage() {
  return (
    <Suspense fallback={<div className="container"><div className="skeleton" style={{ height: 320, marginTop: 40 }} /></div>}>
      <AgentsContent />
    </Suspense>
  );
}
