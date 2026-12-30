"use client";

// Shared E-Commerce Discovery Catalog (powers / and /properties)

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SearchX } from "lucide-react";
import type { CategorySlug, SearchFilters } from "@/types/property";
import { getPrimaryAreaSqm } from "@/lib/format";
import { useEmbassi } from "@/lib/store";
import { CategoryStrip, type QuickCategoryKey } from "@/components/browse/CategoryStrip";
import { BrowseToolbar } from "@/components/browse/BrowseToolbar";
import { FilterDrawer } from "@/components/browse/FilterDrawer";
import { SavedSearchModal } from "@/components/browse/SavedSearchModal";
import { AreaMapView } from "@/components/browse/AreaMapView";
import { PropertyCard } from "@/components/property/PropertyCard";
import { EmptyState } from "@/components/ui/Primitives";

const PAGE_SIZE = 9;

function parseFilters(params: URLSearchParams): SearchFilters {
  return {
    q: params.get("q") ?? "",
    category: (params.get("category") as CategorySlug | "all") || "all",
    subtype: params.get("subtype") ?? "",
    state: params.get("state") ?? "",
    cityLga: params.get("cityLga") ?? "",
    minPrice: params.get("minPrice") ?? "",
    maxPrice: params.get("maxPrice") ?? "",
    beds: params.get("beds") ?? "",
    baths: params.get("baths") ?? "",
    minArea: params.get("minArea") ?? "",
    titleDocument: params.get("titleDocument") ?? "",
    condition: params.get("condition") ?? "",
    hasVideo: params.get("hasVideo") === "1",
    verifiedOnly: params.get("verified") === "1",
    negotiableOnly: params.get("negotiable") === "1",
    sort: (params.get("sort") as SearchFilters["sort"]) || "newest",
  };
}

function toQueryString(filters: SearchFilters): string {
  const p = new URLSearchParams();
  if (filters.q) p.set("q", filters.q);
  if (filters.category !== "all") p.set("category", filters.category);
  if (filters.subtype) p.set("subtype", filters.subtype);
  if (filters.state) p.set("state", filters.state);
  if (filters.cityLga) p.set("cityLga", filters.cityLga);
  if (filters.minPrice) p.set("minPrice", filters.minPrice);
  if (filters.maxPrice) p.set("maxPrice", filters.maxPrice);
  if (filters.beds) p.set("beds", filters.beds);
  if (filters.baths) p.set("baths", filters.baths);
  if (filters.minArea) p.set("minArea", filters.minArea);
  if (filters.titleDocument) p.set("titleDocument", filters.titleDocument);
  if (filters.condition) p.set("condition", filters.condition);
  if (filters.hasVideo) p.set("hasVideo", "1");
  if (filters.verifiedOnly) p.set("verified", "1");
  if (filters.negotiableOnly) p.set("negotiable", "1");
  if (filters.sort !== "newest") p.set("sort", filters.sort);
  return p.toString();
}

export function PropertyCatalog({ syncUrl = true }: { syncUrl?: boolean }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { listings } = useEmbassi();

  const [localFilters, setLocalFilters] = useState<SearchFilters>(() =>
    parseFilters(new URLSearchParams(searchParams.toString()))
  );
  const [filterOpen, setFilterOpen] = useState(false);
  const [saveOpen, setSaveOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");
  const [page, setPage] = useState(1);

  const filters = syncUrl ? parseFilters(new URLSearchParams(searchParams.toString())) : localFilters;

  function updateFilters(patch: Partial<SearchFilters>) {
    const next = { ...filters, ...patch };
    setPage(1);
    if (syncUrl) {
      const qs = toQueryString(next);
      router.replace(qs ? `/properties?${qs}` : "/properties", { scroll: false });
    } else {
      setLocalFilters(next);
    }
  }

  function resetFilters() {
    const cleared: SearchFilters = {
      q: "",
      category: "all",
      subtype: "",
      state: "",
      cityLga: "",
      minPrice: "",
      maxPrice: "",
      beds: "",
      baths: "",
      minArea: "",
      titleDocument: "",
      condition: "",
      hasVideo: false,
      verifiedOnly: false,
      negotiableOnly: false,
      sort: "newest",
    };
    setPage(1);
    if (syncUrl) {
      router.replace("/properties", { scroll: false });
    } else {
      setLocalFilters(cleared);
    }
  }

  const quickKey: QuickCategoryKey = filters.hasVideo
    ? "video-tours"
    : filters.condition === "New Build"
    ? "new-builds"
    : filters.category;

  function handleQuickSelect(key: QuickCategoryKey) {
    if (key === "video-tours") {
      updateFilters({ category: "all", condition: "", hasVideo: true });
    } else if (key === "new-builds") {
      updateFilters({ category: "all", hasVideo: false, condition: "New Build" });
    } else {
      updateFilters({ category: key, hasVideo: false, condition: "", subtype: "" });
    }
  }

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    const list = listings.filter((l) => {
      if (l.status !== "ACTIVE" && l.status !== "UNDER_OFFER") return false;
      if (filters.category !== "all" && l.category !== filters.category) return false;
      if (filters.subtype && l.subtype !== filters.subtype) return false;
      if (filters.state && l.location.state !== filters.state) return false;
      if (filters.cityLga && l.location.cityLga !== filters.cityLga) return false;
      if (filters.minPrice && l.priceAmount < Number(filters.minPrice)) return false;
      if (filters.maxPrice && l.priceAmount > Number(filters.maxPrice)) return false;
      if (filters.beds && (l.specs.bedrooms ?? 0) < Number(filters.beds)) return false;
      if (filters.baths && (l.specs.bathrooms ?? 0) < Number(filters.baths)) return false;
      if (filters.minArea) {
        const sqm = getPrimaryAreaSqm(l) ?? 0;
        if (sqm < Number(filters.minArea)) return false;
      }
      if (filters.titleDocument && l.specs.titleDocument !== filters.titleDocument) return false;
      if (filters.condition && l.specs.buildingCondition !== filters.condition) return false;
      if (filters.hasVideo && !l.video) return false;
      if (filters.verifiedOnly && l.verificationTier < 1) return false;
      if (filters.negotiableOnly && !l.isNegotiable) return false;
      if (q) {
        const hay = `${l.title} ${l.shortId} ${l.subtype} ${l.location.state} ${l.location.cityLga} ${l.location.neighborhood}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (filters.sort === "price_asc") return a.priceAmount - b.priceAmount;
      if (filters.sort === "price_desc") return b.priceAmount - a.priceAmount;
      if (filters.sort === "popular") return b.viewsCount - a.viewsCount;
      return new Date(b.publishedAt ?? b.createdAt).getTime() - new Date(a.publishedAt ?? a.createdAt).getTime();
    });
  }, [listings, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const summary = [
    filters.category !== "all" ? filters.category : "All properties",
    filters.state || filters.q || "Nigeria",
    filters.hasVideo ? "Video Tours" : "",
    filters.verifiedOnly ? "Verified" : "",
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div>
      <CategoryStrip active={quickKey} onSelect={handleQuickSelect} />

      <BrowseToolbar
        totalCount={filtered.length}
        filters={filters}
        onChange={updateFilters}
        onReset={resetFilters}
        onOpenFilters={() => setFilterOpen(true)}
        onOpenSaveSearch={() => setSaveOpen(true)}
        viewMode={viewMode}
        onViewMode={setViewMode}
      />

      {filtered.length === 0 ? (
        <EmptyState
          icon={<SearchX size={22} />}
          title="No matching properties"
          description="Try broadening your price band, removing a location filter, or clearing all filters to explore available listings."
          action={
            <button type="button" className="btn btn-primary" onClick={resetFilters}>
              Clear all filters
            </button>
          }
        />
      ) : viewMode === "map" ? (
        <AreaMapView listings={filtered} />
      ) : (
        <>
          <div className="property-grid">
            {pageItems.map((item) => (
              <PropertyCard key={item.id} listing={item} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination-row" aria-label="Pagination">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                disabled={safePage === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </button>
              {Array.from({ length: totalPages }).map((_, idx) => {
                const n = idx + 1;
                return (
                  <button
                    key={n}
                    type="button"
                    className={`btn btn-sm tabular ${n === safePage ? "btn-dark" : "btn-outline"}`}
                    onClick={() => setPage(n)}
                  >
                    {n}
                  </button>
                );
              })}
              <button
                type="button"
                className="btn btn-outline btn-sm"
                disabled={safePage === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      <FilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        onChange={updateFilters}
        onReset={resetFilters}
        matchCount={filtered.length}
      />

      <SavedSearchModal
        open={saveOpen}
        onClose={() => setSaveOpen(false)}
        queryString={toQueryString(filters)}
        filtersSummary={summary}
      />
    </div>
  );
}
