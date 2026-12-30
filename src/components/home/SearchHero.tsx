"use client";

// Welcoming Split Editorial Hero + Single-Row Search Bar

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, Images, PlayCircle } from "lucide-react";
import { CATEGORIES } from "@/data/taxonomy";
import { SearchAutocomplete } from "@/components/browse/SearchAutocomplete";

export function SearchHero() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [priceBand, setPriceBand] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category !== "all") params.set("category", category);
    if (priceBand === "under-50m") params.set("maxPrice", "50000000");
    if (priceBand === "50m-150m") {
      params.set("minPrice", "50000000");
      params.set("maxPrice", "150000000");
    }
    if (priceBand === "150m-350m") {
      params.set("minPrice", "150000000");
      params.set("maxPrice", "350000000");
    }
    if (priceBand === "350m-plus") params.set("minPrice", "350000000");
    const qs = params.toString();
    router.push(qs ? `/properties?${qs}` : "/properties");
  }

  return (
    <section className="landing-hero-band">
      <div className="container">
        <div className="landing-hero-grid">
          <div>
            <p className="hero-eyebrow">Welcome to EMBASSI</p>
            <h1 className="landing-hero-title">
              A clearer way to buy and sell property.
            </h1>
            <p className="landing-hero-subtitle">
              Whether you are searching for a family home, apartment, plot of land, or commercial
              space — or ready to put your property in front of serious buyers — EMBASSI keeps every
              listing honest, visual, and straightforward.
            </p>

            <div className="landing-hero-ctas">
              <Link href="/properties" className="btn btn-primary btn-lg">
                Browse Properties <ArrowRight size={16} />
              </Link>
              <Link href="/list-property" className="btn btn-outline btn-lg">
                List Your Property
              </Link>
            </div>

            <p className="landing-hero-reassurance">
              No account needed to submit a property · Up to 20 photos &amp; YouTube video tours
            </p>
          </div>

          <div className="landing-hero-visual">
            <div className="landing-hero-photo-frame">
              <img
                src="/images/duplex-ext.jpg"
                alt="Contemporary residential duplex featured on EMBASSI"
              />
            </div>
            <div className="landing-hero-caption">
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <Images size={14} color="var(--accent-primary)" /> Up to 20 photos
              </span>
              <span aria-hidden="true" style={{ color: "var(--border-strong)" }}>|</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <PlayCircle size={14} color="var(--accent-primary)" /> YouTube tours
              </span>
              <span aria-hidden="true" style={{ color: "var(--border-strong)" }}>|</span>
              <span>Reviewed before listing</span>
            </div>
          </div>
        </div>

        {/* Clean Single-Row Property Search Bar */}
        <form className="search-bar-shell landing-search-offset" onSubmit={handleSearch} role="search">
          <div className="search-segment">
            <label className="search-label" htmlFor="hero-location">
              Location or Ref ID
            </label>
            <SearchAutocomplete value={query} onChange={setQuery} />
          </div>

          <div className="search-segment">
            <label className="search-label" htmlFor="hero-category">
              Property Type
            </label>
            <select
              id="hero-category"
              className="search-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">All Properties</option>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="search-segment" style={{ borderRight: "none" }}>
            <label className="search-label" htmlFor="hero-price">
              Price Range (NGN)
            </label>
            <select
              id="hero-price"
              className="search-select"
              value={priceBand}
              onChange={(e) => setPriceBand(e.target.value)}
            >
              <option value="">Any Price</option>
              <option value="under-50m">Under ₦50M</option>
              <option value="50m-150m">₦50M – ₦150M</option>
              <option value="150m-350m">₦150M – ₦350M</option>
              <option value="350m-plus">₦350M+</option>
            </select>
          </div>

          <div className="search-submit-wrap">
            <button type="submit" className="btn btn-primary btn-lg btn-block">
              <Search size={16} />
              <span>Search</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
