"use client";

// M03 — Responsive App Shell & Sticky Editorial Header

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Scale, Menu, X, ShieldCheck, LayoutDashboard, User } from "lucide-react";
import { useEmbassi } from "@/lib/store";

const PRIMARY_LINKS = [
  { href: "/properties", label: "Buy" },
  { href: "/properties?category=land", label: "Land" },
  { href: "/properties?category=houses", label: "Houses" },
  { href: "/properties?category=apartments", label: "Apartments" },
  { href: "/properties?category=commercial", label: "Commercial" },
  { href: "/agents", label: "Agents" },
];

export function Header() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { savedIds, compareIds, activeRole, isSignedIn, setAuthModalOpen } = useEmbassi();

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

            <button
              type="button"
              className="header-util-link"
              style={{ border: "none", background: "transparent" }}
              onClick={() => setAuthModalOpen(true)}
              aria-label="Account and role switcher"
            >
              <User size={16} />
              <span>{isSignedIn ? (activeRole === "ADMIN" ? "Admin" : activeRole === "AGENT" ? "Agent" : "Buyer") : "Sign in"}</span>
            </button>

            <Link href="/list-property" className="btn btn-dark btn-sm">
              List a Property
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
            <Link href="/dashboard/listings" className="mobile-drawer-link" onClick={() => setDrawerOpen(false)}>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <LayoutDashboard size={16} /> Seller Dashboard
              </span>
            </Link>
            <Link href="/dashboard/inquiries" className="mobile-drawer-link" onClick={() => setDrawerOpen(false)}>
              Inquiries & Inspections
            </Link>
            <Link href="/admin" className="mobile-drawer-link" onClick={() => setDrawerOpen(false)}>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <ShieldCheck size={16} /> Admin Console
              </span>
            </Link>
            <Link href="/modules" className="mobile-drawer-link" onClick={() => setDrawerOpen(false)}>
              50 Modules Tracker
            </Link>
            <Link href="/docs" className="mobile-drawer-link" onClick={() => setDrawerOpen(false)}>
              PRD & Docs
            </Link>

            <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
              <button
                type="button"
                className="btn btn-outline btn-block"
                onClick={() => {
                  setDrawerOpen(false);
                  setAuthModalOpen(true);
                }}
              >
                Switch Role / Account
              </button>
              <Link
                href="/list-property"
                className="btn btn-primary btn-block"
                onClick={() => setDrawerOpen(false)}
              >
                List a Property
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
