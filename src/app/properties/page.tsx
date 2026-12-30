import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PropertyCatalog } from "@/components/browse/PropertyCatalog";

export const metadata: Metadata = {
  title: "Browse Properties for Sale",
  description:
    "Explore houses, living apartments, land plots, and commercial properties for sale on EMBASSI.",
};

export default function PropertiesPage() {
  return (
    <div className="container" style={{ paddingBottom: 32 }}>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Properties for Sale</h1>
          <p className="page-subtitle">
            Filter by property type, location, price, title documentation, and video tours.
          </p>
        </div>
      </div>

      <Suspense fallback={<div className="skeleton" style={{ height: 420 }} />}>
        <PropertyCatalog syncUrl />
      </Suspense>
    </div>
  );
}
