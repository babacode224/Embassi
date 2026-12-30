"use client";

// M04 — Editorial Footer & Regional Currency Switcher

import React from "react";
import Link from "next/link";
import { Globe } from "lucide-react";
import { useEmbassi } from "@/lib/store";
import type { CurrencyCode } from "@/types/property";

export function Footer() {
  const { displayCurrency, setDisplayCurrency } = useEmbassi();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="brand-wordmark" style={{ marginBottom: 12 }}>
              EMBASSI <span className="brand-dot" />
            </Link>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", maxWidth: "36ch", lineHeight: 1.6 }}>
              An architectural real estate marketplace built for buying and selling verified land,
              houses, living apartments, and commercial spaces with full photo galleries and video
              walkthroughs.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Marketplace</h3>
            <ul className="footer-links">
              <li><Link href="/properties?category=houses">Houses & Duplexes</Link></li>
              <li><Link href="/properties?category=apartments">Living Apartments</Link></li>
              <li><Link href="/properties?category=land">Land & Plots</Link></li>
              <li><Link href="/properties?category=commercial">Commercial Properties</Link></li>
              <li><Link href="/properties?hasVideo=1">Properties with Video Tours</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Workspace</h3>
            <ul className="footer-links">
              <li><Link href="/list-property">List a Property</Link></li>
              <li><Link href="/dashboard/listings">Seller Dashboard</Link></li>
              <li><Link href="/dashboard/inquiries">Lead & Inspection Inbox</Link></li>
              <li><Link href="/saved">Saved Properties</Link></li>
              <li><Link href="/compare">Compare Properties</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Platform & Docs</h3>
            <ul className="footer-links">
              <li><Link href="/agents">Verified Agents</Link></li>
              <li><Link href="/admin">Admin Moderation Console</Link></li>
              <li><Link href="/modules">50-Module Architecture</Link></li>
              <li><Link href="/docs">PRD, SQL Schema & Deploy Guide</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            © {new Date().getFullYear()} EMBASSI. Always verify property title documents independently
            before making payment.
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Globe size={15} />
            <label htmlFor="footer-currency" className="sr-only">
              Display currency
            </label>
            <select
              id="footer-currency"
              className="select"
              style={{ width: "auto", padding: "6px 10px", fontSize: 13 }}
              value={displayCurrency}
              onChange={(e) => setDisplayCurrency(e.target.value as CurrencyCode)}
            >
              <option value="NGN">NGN (₦)</option>
              <option value="USD">USD ($)</option>
              <option value="GBP">GBP (£)</option>
              <option value="EUR">EUR (€)</option>
            </select>
          </div>
        </div>
      </div>
    </footer>
  );
}
