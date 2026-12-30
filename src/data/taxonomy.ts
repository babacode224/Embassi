// M08 — 2-Level Property Taxonomy & Dynamic Attribute Matrix

import type { CategorySlug } from "@/types/property";

export interface CategoryDefinition {
  slug: CategorySlug;
  label: string;
  shortLabel: string;
  description: string;
  subtypes: string[];
  fields: {
    bedrooms: "required" | "optional" | "hidden";
    bathrooms: "required" | "optional" | "hidden";
    parkingSpaces: "required" | "optional" | "hidden";
    floorAreaSqm: "required" | "optional" | "hidden";
    landArea: "required" | "optional" | "hidden";
    landDimensions: "required" | "optional" | "hidden";
    topography: "required" | "optional" | "hidden";
    floorLevel: "required" | "optional" | "hidden";
    totalFloors: "required" | "optional" | "hidden";
    buildingCondition: "required" | "optional" | "hidden";
    furnishing: "required" | "optional" | "hidden";
    hasBq: "optional" | "hidden";
    yearBuilt: "optional" | "hidden";
    zoning: "required" | "optional" | "hidden";
  };
}

export const CATEGORIES: CategoryDefinition[] = [
  {
    slug: "houses",
    label: "Houses",
    shortLabel: "Houses",
    description: "Duplexes, terraces, bungalows, detached villas, and family homes.",
    subtypes: [
      "Detached Duplex",
      "Semi-Detached Duplex",
      "Terrace Duplex",
      "Bungalow",
      "Mansion / Villa",
      "Townhouse",
      "Block of Flats (Whole)",
      "Maisonette",
    ],
    fields: {
      bedrooms: "required",
      bathrooms: "required",
      parkingSpaces: "optional",
      floorAreaSqm: "optional",
      landArea: "required",
      landDimensions: "optional",
      topography: "hidden",
      floorLevel: "hidden",
      totalFloors: "optional",
      buildingCondition: "required",
      furnishing: "optional",
      hasBq: "optional",
      yearBuilt: "optional",
      zoning: "hidden",
    },
  },
  {
    slug: "apartments",
    label: "Living Apartments",
    shortLabel: "Apartments",
    description: "Flats, penthouses, studios, self-contains, and modern residential suites.",
    subtypes: [
      "1-Bedroom Apartment",
      "2-Bedroom Apartment",
      "3-Bedroom Apartment",
      "4+ Bedroom Apartment",
      "Studio / Self-Contain",
      "Mini-Flat",
      "Penthouse",
      "Loft",
    ],
    fields: {
      bedrooms: "required",
      bathrooms: "required",
      parkingSpaces: "optional",
      floorAreaSqm: "required",
      landArea: "hidden",
      landDimensions: "hidden",
      topography: "hidden",
      floorLevel: "required",
      totalFloors: "optional",
      buildingCondition: "required",
      furnishing: "optional",
      hasBq: "optional",
      yearBuilt: "optional",
      zoning: "hidden",
    },
  },
  {
    slug: "land",
    label: "Land & Plots",
    shortLabel: "Land",
    description: "Residential plots, gated estate parcels, waterfront, commercial & farm land.",
    subtypes: [
      "Residential Plot",
      "Commercial Plot",
      "Mixed-Use Plot",
      "Gated Estate Plot",
      "Waterfront Land",
      "Industrial Land",
      "Agricultural / Farm Land",
      "Corner Piece",
    ],
    fields: {
      bedrooms: "hidden",
      bathrooms: "hidden",
      parkingSpaces: "hidden",
      floorAreaSqm: "hidden",
      landArea: "required",
      landDimensions: "required",
      topography: "required",
      floorLevel: "hidden",
      totalFloors: "hidden",
      buildingCondition: "hidden",
      furnishing: "hidden",
      hasBq: "hidden",
      yearBuilt: "hidden",
      zoning: "optional",
    },
  },
  {
    slug: "commercial",
    label: "Commercial Properties",
    shortLabel: "Commercial",
    description: "Office spaces, plazas, retail shops, warehouses, hotels & event centers.",
    subtypes: [
      "Office Space / Floor",
      "Commercial Plaza / Mall",
      "Retail Shop / Showroom",
      "Warehouse / Factory",
      "Hotel / Guest House",
      "Event Center",
      "School / Hospital Building",
      "Service Station",
    ],
    fields: {
      bedrooms: "hidden",
      bathrooms: "required",
      parkingSpaces: "required",
      floorAreaSqm: "required",
      landArea: "optional",
      landDimensions: "hidden",
      topography: "hidden",
      floorLevel: "optional",
      totalFloors: "required",
      buildingCondition: "required",
      furnishing: "optional",
      hasBq: "hidden",
      yearBuilt: "optional",
      zoning: "required",
    },
  },
  {
    slug: "mixed-use",
    label: "Mixed-Use & Specialty",
    shortLabel: "Mixed-Use",
    description: "Live-work buildings, uncompleted shells, and Joint Venture opportunities.",
    subtypes: [
      "Residential + Commercial",
      "Uncompleted Building / Shell",
      "Short-Let Investment Block",
      "Joint Venture (JV) Property",
    ],
    fields: {
      bedrooms: "optional",
      bathrooms: "optional",
      parkingSpaces: "optional",
      floorAreaSqm: "required",
      landArea: "required",
      landDimensions: "optional",
      topography: "hidden",
      floorLevel: "optional",
      totalFloors: "optional",
      buildingCondition: "required",
      furnishing: "optional",
      hasBq: "optional",
      yearBuilt: "optional",
      zoning: "required",
    },
  },
];

export function getCategoryDef(slug: CategorySlug | string): CategoryDefinition {
  return CATEGORIES.find((c) => c.slug === slug) ?? CATEGORIES[0];
}
