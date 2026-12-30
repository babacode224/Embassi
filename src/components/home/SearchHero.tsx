"use client";

// M21 — Compact Editorial Hero & Single-Row Property Search Bar

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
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
    <section className="hero-section">
      <p className="hero-eyebrow">EMBASSI · Real Estate Marketplace</p>
      <h1 className="hero-title">Find property worth owning.</h1>
      <p className="hero-subtitle">
        Browse verified land, houses, living apartments, and commercial spaces for sale — complete
        with up to 20 high-resolution photos and YouTube video walkthroughs.
      </p>

      <form className="search-bar-shell" onSubmit={handleSearch} role="search">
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
            <span>Search Properties</span>
          </button>
        </div>
      </form>
    </section>
  );
}
