"use client";

// M04 — Clean Public Footer (Zero Admin/Backend Links Exposed; Hidden on /embassi-hq)

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { useEmbassi } from "@/lib/store";
import type { CurrencyCode } from "@/types/property";

export function Footer() {
  const pathname = usePathname();
  const { displayCurrency, setDisplayCurrency } = useEmbassi();

  if (pathname?.startsWith("/embassi-hq")) return null;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="footer-logo-link" aria-label="EMBASSI Real Estate Home">
              <img
                src="/brand/embassi-logo-full.png"
                alt="EMBASSI Real Estate"
                className="footer-logo-img"
              />
            </Link>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", maxWidth: "36ch", lineHeight: 1.6 }}>
              Discover verified land, houses, living apartments, and commercial properties for sale.
              Want to sell? Submit your property in minutes — no account required.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Explore</h3>
            <ul className="footer-links">
              <li><Link href="/properties?category=houses">Houses & Duplexes</Link></li>
              <li><Link href="/properties?category=apartments">Living Apartments</Link></li>
              <li><Link href="/properties?category=land">Land & Plots</Link></li>
              <li><Link href="/properties?category=commercial">Commercial Properties</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Buyers</h3>
            <ul className="footer-links">
              <li><Link href="/properties?hasVideo=1">Video Walkthroughs</Link></li>
              <li><Link href="/saved">Saved Properties</Link></li>
              <li><Link href="/compare">Compare Side-by-Side</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Sell With Us</h3>
            <ul className="footer-links">
              <li><Link href="/list-property">Submit a Property</Link></li>
              <li><Link href="/properties">View Live Listings</Link></li>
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
