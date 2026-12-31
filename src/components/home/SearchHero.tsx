"use client";

// Adapted Editorial Hero — Inspired by transform-data-hero.html
// Keeps EMBASSI's approved copy, dual buyer/seller entry, and live property search.

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUp,
  Building2,
  Home,
  MapPin,
  PlayCircle,
  Store,
  LayoutGrid,
} from "lucide-react";
import { AerialBackgroundReel } from "@/components/home/AerialBackgroundReel";
import { SearchAutocomplete } from "@/components/browse/SearchAutocomplete";

const QUICK_CHIPS = [
  { key: "all", label: "All", icon: LayoutGrid },
  { key: "houses", label: "Houses", icon: Home },
  { key: "apartments", label: "Apartments", icon: Building2 },
  { key: "land", label: "Land", icon: MapPin },
  { key: "commercial", label: "Commercial", icon: Store },
  { key: "video", label: "Video Tours", icon: PlayCircle },
] as const;

export function SearchHero() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedChip, setSelectedChip] = useState<(typeof QUICK_CHIPS)[number]["key"]>("all");

  function handleSearch(e?: React.FormEvent) {
    e?.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (selectedChip === "video") {
      params.set("hasVideo", "1");
    } else if (selectedChip !== "all") {
      params.set("category", selectedChip);
    }
    const qs = params.toString();
    router.push(qs ? `/properties?${qs}` : "/properties");
  }

  return (
    <section className="td-hero">
      <AerialBackgroundReel />

      <div className="td-hero-inner">
        {/* Top pill badge matching reference .badge */}
        <Link href="/properties" className="td-badge">
          <span className="td-badge-pill">
            <img
              src="/brand/embassi-mark-light.png"
              alt=""
              style={{ height: 14, width: "auto", display: "block" }}
            />
            EMBASSI
          </span>
          <span className="td-badge-text">Welcome to EMBASSI</span>
        </Link>

        {/* Main headline — Fustat Bold, tight editorial tracking */}
        <h1 className="td-hero-title">A clearer way to buy and sell property.</h1>

        {/* Preserved EMBASSI hero subtitle */}
        <p className="td-hero-sub">
          Whether you are searching for a family home, apartment, plot of land, or commercial
          space — or ready to put your property in front of serious buyers — EMBASSI keeps every
          listing honest, visual, and straightforward.
        </p>

        {/* Central translucent glass command shell adapted from reference .box */}
        <form className="td-glass-box" onSubmit={handleSearch} role="search">
          <div className="td-glass-top">
            <div className="td-glass-top-left">
              <span>No account needed to submit a property</span>
              <Link href="/list-property" className="td-green-pill">
                List Your Property
              </Link>
            </div>
            <div className="td-glass-top-right">
              <PlayCircle size={13} aria-hidden="true" />
              <span>Up to 20 photos &amp; YouTube tours</span>
            </div>
          </div>

          <div className="td-input-card">
            <div className="td-input-row">
              <div style={{ flex: 1, minWidth: 0 }}>
                <SearchAutocomplete
                  value={query}
                  onChange={setQuery}
                  placeholder="Search location, neighborhood, or Ref #EM8492..."
                />
              </div>
              <button
                type="submit"
                className="td-go-btn"
                aria-label="Search properties"
              >
                <ArrowUp size={17} strokeWidth={2.1} />
              </button>
            </div>

            <div className="td-input-bottom">
              <div className="td-chips" role="tablist" aria-label="Quick property categories">
                {QUICK_CHIPS.map(({ key, label, icon: Icon }) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={selectedChip === key}
                    className={`td-chip ${selectedChip === key ? "active" : ""}`}
                    onClick={() => setSelectedChip(key)}
                  >
                    <Icon size={13} strokeWidth={1.7} aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
              <span className="td-reviewed-note">Reviewed before listing</span>
            </div>
          </div>
        </form>

        {/* Subtle secondary links keeping both buyer & seller paths effortless */}
        <div className="td-below-actions">
          <Link href="/properties" className="td-secondary-link">
            Browse Properties →
          </Link>
          <span aria-hidden="true" style={{ opacity: 0.35 }}>·</span>
          <Link href="/list-property" className="td-secondary-link">
            List Your Property
          </Link>
        </div>
      </div>
    </section>
  );
}
