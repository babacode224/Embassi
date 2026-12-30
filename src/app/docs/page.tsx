"use client";

// M50 — Project Docs Viewer: GitHub, Vercel Deploy Commands & Copyable SQL Schema

import React from "react";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { useEmbassi } from "@/lib/store";

const DEPLOY_COMMANDS = `# 1. Initialize & push EMBASSI to GitHub
git add .
git commit -m "feat: initial EMBASSI 50-module real estate marketplace"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/embassi.git
git push -u origin main

# 2. Deploy on Vercel
# Visit https://vercel.com/new -> Import your "embassi" GitHub repo
# Framework Preset: Next.js (auto-detected)
# Build Command: npm run build
# Click "Deploy" — zero required env vars for the live storefront!`;

const SQL_SNIPPET = `CREATE TABLE listings (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  short_id            VARCHAR(12) UNIQUE NOT NULL,
  slug                VARCHAR(140) NOT NULL,
  seller_id           UUID NOT NULL,
  category            VARCHAR(24) NOT NULL,
  subtype             VARCHAR(60) NOT NULL,
  status              VARCHAR(24) NOT NULL DEFAULT 'DRAFT',
  title               VARCHAR(120) NOT NULL,
  price_amount        BIGINT NOT NULL,
  currency            CHAR(3) NOT NULL DEFAULT 'NGN',
  photo_count         SMALLINT NOT NULL DEFAULT 0 CHECK (photo_count BETWEEN 0 AND 20),
  has_video           BOOLEAN NOT NULL DEFAULT FALSE,
  title_document      VARCHAR(60) NOT NULL,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE listing_photos (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id     UUID NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  url_full       TEXT NOT NULL,
  sha256_hash    CHAR(64) NOT NULL,
  room_tag       VARCHAR(40),
  caption        VARCHAR(80),
  display_order  SMALLINT NOT NULL CHECK (display_order BETWEEN 0 AND 19),
  is_cover       BOOLEAN NOT NULL DEFAULT FALSE,
  UNIQUE (listing_id, display_order),
  UNIQUE (listing_id, sha256_hash)
);

CREATE TABLE listing_videos (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id        UUID NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  youtube_video_id  VARCHAR(16) NOT NULL,
  canonical_url     TEXT NOT NULL,
  is_short          BOOLEAN NOT NULL DEFAULT FALSE,
  title             VARCHAR(160)
);`;

function CopyBlock({ label, code }: { label: string; code: string }) {
  const { showToast } = useEmbassi();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      showToast(`${label} copied`, { tone: "success" });
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  }

  return (
    <div className="surface-card" style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600 }}>{label}</h2>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => void handleCopy()}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        style={{
          margin: 0,
          padding: 16,
          background: "#141413",
          color: "#fafaf8",
          borderRadius: 6,
          fontSize: 12.5,
          lineHeight: 1.55,
          overflowX: "auto",
        }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function DocsPage() {
  return (
    <div className="container" style={{ paddingBottom: 56, maxWidth: 960 }}>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">EMBASSI Documentation & Export</h1>
          <p className="page-subtitle">
            Complete project docs live in <code>docs/</code> inside the repository for effortless GitHub & Vercel deployment.
          </p>
        </div>
      </div>

      <div className="surface-card" style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 10 }}>Included Repository Documents</h2>
        <ul className="footer-links" style={{ gap: 8 }}>
          <li><code>docs/PRD.md</code> — Full Product Requirements Document updated for <strong>EMBASSI</strong></li>
          <li><code>docs/MODULES.md</code> — All 50 discrete modules mapped to exact file paths</li>
          <li><code>docs/DATABASE_SCHEMA.sql</code> — Production PostgreSQL schema with strict 20-photo constraint</li>
          <li><code>docs/mockups/</code> — Reference editorial UI mockups (Browse, PDP, 20-Photo Wizard)</li>
          <li><code>vercel.json</code> — Ready-to-deploy Vercel config with security headers & CDN caching</li>
          <li><code>README.md</code> — Local setup, GitHub push, Vercel deploy, and backend swap guide</li>
        </ul>
      </div>

      <CopyBlock label="GitHub Push & Vercel Deploy Commands" code={DEPLOY_COMMANDS} />
      <CopyBlock label="PostgreSQL Schema Preview (docs/DATABASE_SCHEMA.sql)" code={SQL_SNIPPET} />
    </div>
  );
}
