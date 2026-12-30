import React, { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Camera, PlayCircle, ShieldCheck } from "lucide-react";
import { SearchHero } from "@/components/home/SearchHero";
import { PropertyCatalog } from "@/components/browse/PropertyCatalog";

export default function HomePage() {
  return (
    <div className="container">
      <SearchHero />

      <Suspense fallback={<div className="skeleton" style={{ height: 420 }} />}>
        <PropertyCatalog syncUrl={false} />
      </Suspense>

      <section
        style={{
          marginTop: 64,
          padding: "36px 28px",
          background: "var(--bg-surface)",
          border: "1px solid var(--border-hairline)",
          borderRadius: "var(--radius-md)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 28,
        }}
      >
        <div>
          <Camera size={22} color="var(--accent-primary)" />
          <h2 style={{ fontSize: 16, fontWeight: 600, marginTop: 12 }}>Up to 20 Photos per Listing</h2>
          <p style={{ fontSize: 13.5, color: "var(--text-secondary)", marginTop: 6 }}>
            Showcase every room, compound angle, road frontage, and boundary view with automatic
            compression and cover ordering.
          </p>
        </div>

        <div>
          <PlayCircle size={22} color="var(--accent-primary)" />
          <h2 style={{ fontSize: 16, fontWeight: 600, marginTop: 12 }}>YouTube Video Walkthroughs</h2>
          <p style={{ fontSize: 13.5, color: "var(--text-secondary)", marginTop: 6 }}>
            Paste any YouTube or Shorts link to embed a clean, privacy-enhanced video tour right
            alongside your gallery.
          </p>
        </div>

        <div>
          <ShieldCheck size={22} color="var(--accent-primary)" />
          <h2 style={{ fontSize: 16, fontWeight: 600, marginTop: 12 }}>Moderated & Structured</h2>
          <p style={{ fontSize: 13.5, color: "var(--text-secondary)", marginTop: 6 }}>
            Every category adapts its specs — land titles, bedrooms, zoning, and pricing — backed by
            verification badges and review queues.
          </p>
          <Link
            href="/list-property"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 13.5,
              fontWeight: 600,
              color: "var(--accent-primary)",
              marginTop: 12,
            }}
          >
            List your property now <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
}
