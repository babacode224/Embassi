"use client";

// Property Detail Page (PDP) — Combines M06, M17, M18, M20, M29–M34 & M46

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useEmbassi } from "@/lib/store";
import { buildListingJsonLd, extractShortIdFromParam } from "@/lib/seo";
import { GalleryMosaic } from "@/components/media/GalleryMosaic";
import { PhotoLightbox } from "@/components/media/PhotoLightbox";
import { YouTubeTourPlayer } from "@/components/media/YouTubeTourPlayer";
import { PdpHeader } from "@/components/pdp/PdpHeader";
import { PdpSpecs } from "@/components/pdp/PdpSpecs";
import { PdpDetails } from "@/components/pdp/PdpDetails";
import { PdpLocation } from "@/components/pdp/PdpLocation";
import { InquiryCard } from "@/components/pdp/InquiryCard";
import { SimilarAndMortgage } from "@/components/pdp/SimilarAndMortgage";
import { EmptyState } from "@/components/ui/Primitives";

export default function PropertyDetailPage() {
  const params = useParams<{ slug: string }>();
  const { listings, getSeller, recordView } = useEmbassi();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const videoRef = useRef<HTMLElement>(null);

  const shortId = extractShortIdFromParam(params?.slug ?? "");
  const isAdminPreview =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("preview") === "admin";
  const found = listings.find(
    (l) => l.shortId.toUpperCase() === shortId || `${l.slug}-${l.shortId.toLowerCase()}` === params?.slug
  );
  const listing =
    found &&
    (isAdminPreview ||
      found.status === "ACTIVE" ||
      found.status === "UNDER_OFFER" ||
      found.status === "SOLD")
      ? found
      : undefined;

  useEffect(() => {
    if (listing) recordView(listing.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listing?.id]);

  if (!listing) {
    return (
      <div className="container-pdp" style={{ padding: "56px 16px" }}>
        <EmptyState
          title="Property not found"
          description="This listing may have been removed or the reference link is incorrect."
          action={
            <Link href="/properties" className="btn btn-primary">
              <ArrowLeft size={15} /> Back to Marketplace
            </Link>
          }
        />
      </div>
    );
  }

  const seller = getSeller(listing.sellerId);
  const jsonLd = buildListingJsonLd(listing);

  return (
    <div className="container-pdp" style={{ paddingBottom: 88 }}>
      {/* M06 — RealEstateListing JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PdpHeader listing={listing} />

      <GalleryMosaic
        photos={listing.photos}
        title={listing.title}
        hasVideo={Boolean(listing.video)}
        onOpenLightbox={(idx) => setLightboxIndex(idx)}
        onJumpToVideo={() => videoRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })}
      />

      <div className="pdp-layout">
        <div>
          <PdpSpecs listing={listing} />
          <PdpDetails listing={listing} />

          {listing.video && (
            <section className="pdp-section" ref={videoRef} id="video-tour">
              <h2 className="pdp-section-title">Property Video Tour</h2>
              <YouTubeTourPlayer video={listing.video} fallbackPoster={listing.photos[0]?.url} />
            </section>
          )}

          <PdpLocation listing={listing} />
        </div>

        <aside>
          <InquiryCard listing={listing} seller={seller} />
        </aside>
      </div>

      <SimilarAndMortgage listing={listing} />

      <PhotoLightbox
        photos={[...listing.photos].sort((a, b) => a.displayOrder - b.displayOrder)}
        openIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  );
}
