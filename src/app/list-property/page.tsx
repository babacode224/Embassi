import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ListingWizard } from "@/components/wizard/ListingWizard";

export const metadata: Metadata = {
  title: "List a Property",
  description:
    "List houses, living apartments, land plots, or commercial properties on EMBASSI with up to 20 photos and a YouTube video tour.",
};

export default function ListPropertyPage() {
  return (
    <Suspense fallback={<div className="container-wizard"><div className="skeleton" style={{ height: 480, marginTop: 40 }} /></div>}>
      <ListingWizard />
    </Suspense>
  );
}
