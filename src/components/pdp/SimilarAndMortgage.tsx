"use client";

// M34 — Similar Properties Rail & Interactive Mortgage / Payment Breakdown Estimator

import React, { useMemo, useState } from "react";
import type { Listing } from "@/types/property";
import { formatMoney } from "@/lib/format";
import { useEmbassi } from "@/lib/store";
import { PropertyCard } from "@/components/property/PropertyCard";

export function SimilarAndMortgage({ listing }: { listing: Listing }) {
  const { listings, displayCurrency } = useEmbassi();
  const [downPct, setDownPct] = useState(30);
  const [years, setYears] = useState(15);
  const [annualRate, setAnnualRate] = useState(18);

  const monthlyEstimate = useMemo(() => {
    const principal = listing.priceAmount * (1 - downPct / 100);
    const r = annualRate / 100 / 12;
    const n = years * 12;
    if (r === 0) return principal / n;
    return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }, [listing.priceAmount, downPct, years, annualRate]);

  const similar = useMemo(() => {
    const candidates = listings.filter(
      (l) => l.id !== listing.id && (l.status === "ACTIVE" || l.status === "UNDER_OFFER")
    );
    return [...candidates]
      .sort((a, b) => {
        const aScore =
          (a.category === listing.category ? 3 : 0) +
          (a.location.state === listing.location.state ? 2 : 0);
        const bScore =
          (b.category === listing.category ? 3 : 0) +
          (b.location.state === listing.location.state ? 2 : 0);
        return bScore - aScore;
      })
      .slice(0, 3);
  }, [listings, listing]);

  return (
    <>
      <section className="pdp-section">
        <h2 className="pdp-section-title">Payment / Mortgage Estimator</h2>
        <div className="surface-card">
          <div className="form-grid-3">
            <div className="field-group">
              <label className="field-label" htmlFor="mort-down">
                Down Payment ({downPct}%)
              </label>
              <input
                id="mort-down"
                type="range"
                min={10}
                max={80}
                step={5}
                value={downPct}
                onChange={(e) => setDownPct(Number(e.target.value))}
              />
              <span className="field-hint tabular">
                {formatMoney(listing.priceAmount * (downPct / 100), listing.currency, displayCurrency)} upfront
              </span>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="mort-years">
                Tenure ({years} years)
              </label>
              <input
                id="mort-years"
                type="range"
                min={1}
                max={25}
                step={1}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
              />
              <span className="field-hint tabular">{years * 12} monthly installments</span>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="mort-rate">
                Interest Rate ({annualRate}% p.a.)
              </label>
              <input
                id="mort-rate"
                type="range"
                min={5}
                max={30}
                step={0.5}
                value={annualRate}
                onChange={(e) => setAnnualRate(Number(e.target.value))}
              />
              <span className="field-hint">Indicative estimate only</span>
            </div>
          </div>

          <hr className="divider" />
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: 10 }}>
            <span style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>
              Estimated monthly payment
            </span>
            <span className="tabular" style={{ fontSize: 24, fontWeight: 700, color: "var(--accent-primary)" }}>
              {formatMoney(monthlyEstimate, listing.currency, displayCurrency)} / mo
            </span>
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section style={{ marginTop: 48 }}>
          <h2 className="pdp-section-title" style={{ marginBottom: 18 }}>
            Similar Properties
          </h2>
          <div className="property-grid">
            {similar.map((item) => (
              <PropertyCard key={item.id} listing={item} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
