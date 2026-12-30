import React from "react";
import { SearchHero } from "@/components/home/SearchHero";
import {
  BuyerSellerSplit,
  CategoryShowcase,
  FeaturedListingsSection,
  FinalCtaBand,
  HowItWorksSection,
  LandingFaqSection,
  MediaStandardSection,
  PopularLocationsSection,
  TrustStandardsStrip,
} from "@/components/home/LandingSections";

export default function HomePage() {
  return (
    <>
      <SearchHero />
      <TrustStandardsStrip />
      <CategoryShowcase />
      <FeaturedListingsSection />
      <BuyerSellerSplit />
      <HowItWorksSection />
      <MediaStandardSection />
      <PopularLocationsSection />
      <LandingFaqSection />
      <FinalCtaBand />
    </>
  );
}
