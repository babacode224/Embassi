"use client";

// M03 — Clean Public Header (Mobile-Friendly; Hidden on /embassi-hq Admin Backend)

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Scale, Menu, X } from "lucide-react";
import { useEmbassi } from "@/lib/store";

const PRIMARY_LINKS = [
  { href: "/properties", label: "Buy" },
  { href: "/properties?category=land", label: "Land" },
  { href: "/properties?category=houses", label: "Houses" },
  { href: "/properties?category=apartments", label: "Apartments" },
  { href: "/properties?category=commercial", label: "Commercial" },
];

export function Header() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { savedIds, compareIds } = useEmbassi();

  // Keep the hidden admin backend completely separated from the public storefront chrome
  if (pathname?.startsWith("/embassi-hq")) return null;

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand-wordmark" aria-label="EMBASSI Home">
            <span>EMBASSI</span>
            <span className="brand-dot" aria-hidden="true" />
          </Link>

          <nav className="header-nav" aria-label="Main navigation">
            {PRIMARY_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={pathname === link.href ? "active" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link href="/saved" className="header-util-link" aria-label="Saved properties">
              <Heart size={16} />
              <span>Saved</span>
              {savedIds.length > 0 && <span className="count-chip">{savedIds.length}</span>}
            </Link>

            <Link href="/compare" className="header-util-link" aria-label="Compare properties">
              <Scale size={16} />
              <span>Compare</span>
              {compareIds.length > 0 && <span className="count-chip">{compareIds.length}</span>}
            </Link>

            <Link href="/list-property" className="btn btn-dark btn-sm">
              List Property
            </Link>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="mobile-drawer" onClick={() => setDrawerOpen(false)}>
          <div className="mobile-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <span className="brand-wordmark" style={{ fontSize: 18 }}>
                EMBASSI <span className="brand-dot" />
              </span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>

            {PRIMARY_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="mobile-drawer-link"
                onClick={() => setDrawerOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/saved" className="mobile-drawer-link" onClick={() => setDrawerOpen(false)}>
              <span>Saved Properties</span>
              <span className="count-chip">{savedIds.length}</span>
            </Link>
            <Link href="/compare" className="mobile-drawer-link" onClick={() => setDrawerOpen(false)}>
              <span>Compare</span>
              <span className="count-chip">{compareIds.length}</span>
            </Link>

            <div style={{ marginTop: 22 }}>
              <Link
                href="/list-property"
                className="btn btn-primary btn-block"
                onClick={() => setDrawerOpen(false)}
              >
                List Property (No Account Needed)
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
