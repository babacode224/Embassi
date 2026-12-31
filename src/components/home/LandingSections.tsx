"use client";

// Editorial Landing Page Sections — Calm, Spacious, Built for Both Buyers & Sellers

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, MapPin } from "lucide-react";
import { useEmbassi } from "@/lib/store";
import { PropertyCard } from "@/components/property/PropertyCard";

const CATEGORY_CARDS = [
  {
    href: "/properties?category=houses",
    title: "Houses & Duplexes",
    desc: "Detached homes, terraces, bungalows, and family residences.",
    img: "/images/terrace-houses.jpg",
  },
  {
    href: "/properties?category=apartments",
    title: "Living Apartments",
    desc: "Modern flats, penthouses, studios, and waterfront suites.",
    img: "/images/apartment-ext.jpg",
  },
  {
    href: "/properties?category=land",
    title: "Land & Plots",
    desc: "Dry residential plots, gated estates, and investment parcels.",
    img: "/images/land-plot.jpg",
  },
  {
    href: "/properties?category=commercial",
    title: "Commercial Spaces",
    desc: "Office floors, retail plazas, warehouses, and mixed-use buildings.",
    img: "/images/commercial-plaza.jpg",
  },
];

const POPULAR_AREAS = [
  { name: "Lekki Phase 1", state: "Lagos", q: "Lekki Phase 1" },
  { name: "Ikoyi", state: "Lagos", q: "Ikoyi" },
  { name: "Victoria Island", state: "Lagos", q: "Victoria Island" },
  { name: "Ikeja GRA", state: "Lagos", q: "Ikeja GRA" },
  { name: "Epe / Alaro City", state: "Lagos", q: "Epe" },
  { name: "Katampe Extension", state: "Abuja (FCT)", q: "Katampe" },
  { name: "Maitama", state: "Abuja (FCT)", q: "Maitama" },
  { name: "Old GRA", state: "Port Harcourt", q: "Old GRA" },
];

const FAQ_ITEMS = [
  {
    q: "Do I need to create an account to list my property?",
    a: "No. Simply click List Property, fill out your contact information and property details, attach up to 20 photos and an optional YouTube video link, and submit. Our team handles the rest.",
  },
  {
    q: "What happens after I submit a property?",
    a: "Every submission goes privately to the EMBASSI review desk first. We reach out via phone, WhatsApp, or email to confirm key facts and availability before publishing the listing live to buyers.",
  },
  {
    q: "How many photos and videos can a listing include?",
    a: "Each property supports between 3 and 20 high-resolution photos plus an optional YouTube or YouTube Shorts walkthrough link so buyers get an honest, complete view before visiting.",
  },
  {
    q: "What kinds of properties can be bought or listed?",
    a: "Everything from bare residential or commercial plots of land to living apartments, studios, bungalows, duplexes, terrace townhouses, office plazas, warehouses, and mixed-use buildings.",
  },
  {
    q: "How are buyers protected on EMBASSI?",
    a: "Listings are reviewed before appearing publicly, asking prices are shown upfront (no \"DM for price\" guesswork), and declared title documents are clearly labeled. We always recommend conducting an independent legal search before transferring funds.",
  },
];

export function TrustStandardsStrip() {
  const stats = [
    { value: "20 Photos", label: "Crisp gallery limit per property" },
    { value: "YouTube Tours", label: "Walkthrough video on every listing" },
    { value: "0 Accounts", label: "Needed to submit a property" },
    { value: "100% Reviewed", label: "Checked before going live" },
  ];

  return (
    <section className="landing-strip-band">
      <div className="container">
        <div className="landing-strip-grid">
          {stats.map((s) => (
            <div key={s.value} className="landing-strip-item">
              <div className="landing-strip-value">{s.value}</div>
              <div className="landing-strip-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CategoryShowcase() {
  return (
    <section className="landing-band">
      <div className="container">
        <div className="landing-section-head">
          <div>
            <p className="landing-kicker">Explore Categories</p>
            <h2 className="landing-heading">Every kind of property, clearly organized.</h2>
          </div>
          <Link href="/properties" className="landing-text-link">
            Browse all properties <ArrowRight size={15} />
          </Link>
        </div>

        <div className="landing-cat-grid">
          {CATEGORY_CARDS.map((cat) => (
            <Link key={cat.title} href={cat.href} className="landing-cat-card">
              <div className="landing-cat-img">
                <img src={cat.img} alt={cat.title} loading="lazy" />
              </div>
              <div className="landing-cat-body">
                <h3>{cat.title}</h3>
                <p>{cat.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturedListingsSection() {
  const { listings } = useEmbassi();
  const featured = listings
    .filter((l) => l.status === "ACTIVE" || l.status === "UNDER_OFFER")
    .sort(
      (a, b) =>
        new Date(b.publishedAt ?? b.createdAt).getTime() -
        new Date(a.publishedAt ?? a.createdAt).getTime()
    )
    .slice(0, 6);

  return (
    <section className="landing-band landing-band-surface">
      <div className="container">
        <div className="landing-section-head">
          <div>
            <p className="landing-kicker">Featured Live Listings</p>
            <h2 className="landing-heading">Recently reviewed and ready to inspect.</h2>
          </div>
          <Link href="/properties" className="btn btn-outline btn-sm">
            View all live listings <ArrowRight size={14} />
          </Link>
        </div>

        <div className="property-grid">
          {featured.map((item) => (
            <PropertyCard key={item.id} listing={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function BuyerSellerSplit() {
  return (
    <section className="landing-band" id="how-we-help">
      <div className="container">
        <div style={{ maxWidth: "56ch", marginBottom: 40 }}>
          <p className="landing-kicker">Built for Both Sides</p>
          <h2 className="landing-heading">
            Designed to make property simple for buyers and sellers alike.
          </h2>
          <p className="landing-lead">
            Whether you are making your biggest purchase or placing a property on the market,
            EMBASSI removes guesswork, clutter, and unnecessary friction.
          </p>
        </div>

        <div className="dual-value-grid">
          <div className="dual-value-card">
            <span className="dual-value-tag">For Buyers &amp; Investors</span>
            <h3 className="dual-value-title">See the full story before you drive across town.</h3>
            <p className="dual-value-desc">
              Stop wasting weekends chasing outdated posts or vague &ldquo;DM for price&rdquo;
              listings. Evaluate every detail calmly from your phone or laptop.
            </p>
            <ul className="dual-value-list">
              <li><Check size={16} /> Transparent asking prices &amp; price-per-sqm comparisons</li>
              <li><Check size={16} /> Up to 20 high-resolution photos plus embedded YouTube walkthroughs</li>
              <li><Check size={16} /> Clear title documents (C of O, Governor&apos;s Consent, Deed, Survey)</li>
              <li><Check size={16} /> Save favorites, compare up to 4 side-by-side &amp; book viewings easily</li>
            </ul>
            <div style={{ marginTop: "auto", paddingTop: 12 }}>
              <Link href="/properties" className="btn btn-primary">
                Start Browsing <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="dual-value-card dual-value-card-alt">
            <span className="dual-value-tag">For Owners, Agents &amp; Developers</span>
            <h3 className="dual-value-title">Submit in minutes. Reach serious buyers cleanly.</h3>
            <p className="dual-value-desc">
              No account to manage, no confusing dashboard to learn. Share your property once and
              let us present it like a flagship storefront.
            </p>
            <ul className="dual-value-list">
              <li><Check size={16} /> Simple no-account form — just your contact info &amp; property details</li>
              <li><Check size={16} /> Showcase up to 20 photos alongside a full YouTube tour link</li>
              <li><Check size={16} /> Human follow-up before going live so your listing looks its best</li>
              <li><Check size={16} /> Direct phone, WhatsApp, and scheduled inspection inquiries</li>
            </ul>
            <div style={{ marginTop: "auto", paddingTop: 12 }}>
              <Link href="/list-property" className="btn btn-dark">
                List Your Property <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  const [mode, setMode] = useState<"selling" | "buying">("buying");

  const steps =
    mode === "buying"
      ? [
          {
            num: "01",
            title: "Search & Filter Clearly",
            body: "Filter live listings by property type, neighborhood, budget, title document, or video availability.",
          },
          {
            num: "02",
            title: "Inspect Photos & Video",
            body: "Browse up to 20 crisp photos in a fullscreen gallery and watch the YouTube walkthrough right on the page.",
          },
          {
            num: "03",
            title: "Connect & View",
            body: "Compare your shortlist, message via WhatsApp, reveal the contact number, or request an inspection slot.",
          },
        ]
      : [
          {
            num: "01",
            title: "Fill the Submission Form",
            body: "No signup required. Enter your contact info, asking price, specs, up to 20 photos, and optional YouTube link.",
          },
          {
            num: "02",
            title: "We Reach Out to Confirm",
            body: "The EMBASSI team reviews your submission and contacts you directly to verify details and answer questions.",
          },
          {
            num: "03",
            title: "Published Live to Buyers",
            body: "Once verified, your property goes live in a clean, professional layout built to attract serious inquiries.",
          },
        ];

  return (
    <section className="landing-band landing-band-subtle" id="how-it-works">
      <div className="container">
        <div className="landing-section-head">
          <div>
            <p className="landing-kicker">How It Works</p>
            <h2 className="landing-heading">Three straightforward steps.</h2>
          </div>

          <div className="segmented-toggle" role="tablist" aria-label="Journey switcher">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "buying"}
              className={`segmented-btn ${mode === "buying" ? "active" : ""}`}
              onClick={() => setMode("buying")}
            >
              Buying a Property
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "selling"}
              className={`segmented-btn ${mode === "selling" ? "active" : ""}`}
              onClick={() => setMode("selling")}
            >
              Listing a Property
            </button>
          </div>
        </div>

        <div className="how-steps-grid">
          {steps.map((step) => (
            <div key={step.num} className="how-step-card">
              <span className="how-step-num tabular">{step.num}</span>
              <h3 className="how-step-title">{step.title}</h3>
              <p className="how-step-body">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MediaStandardSection() {
  return (
    <section className="landing-band">
      <div className="container">
        <div className="editorial-split">
          <div className="editorial-photo-pair">
            <div className="editorial-photo-box">
              <img src="/images/living-room.jpg" alt="Sunlit contemporary living room interior" loading="lazy" />
            </div>
            <div className="editorial-photo-box">
              <img src="/images/kitchen.jpg" alt="Modern bespoke marble and walnut kitchen" loading="lazy" />
            </div>
          </div>

          <div>
            <p className="landing-kicker">Why Listings Look Better Here</p>
            <h2 className="landing-heading">Built like a showcase, not a noisy classified board.</h2>
            <p className="landing-lead" style={{ marginTop: 14 }}>
              Every property on EMBASSI receives clean architectural photography framing, structured
              specifications tailored to its category, and generous whitespace — so serious buyers
              focus on the property itself instead of pop-ups and clutter.
            </p>
            <div className="editorial-points">
              <div>
                <strong>Category-smart specifications</strong>
                <span>Land listings highlight plot size, dimensions, and topography — never irrelevant bedroom counts.</span>
              </div>
              <div>
                <strong>Privacy-respecting locations</strong>
                <span>Approximate neighborhood radius protects owners while giving buyers full area context.</span>
              </div>
              <div>
                <strong>Fast on every phone</strong>
                <span>Clean galleries and click-to-play YouTube embeds stay responsive even on mobile data.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PopularLocationsSection() {
  return (
    <section className="landing-band landing-band-surface">
      <div className="container">
        <div className="landing-section-head">
          <div>
            <p className="landing-kicker">Popular Neighborhoods</p>
            <h2 className="landing-heading">Browse where buyers are looking.</h2>
          </div>
          <Link href="/properties" className="landing-text-link">
            Explore all locations <ArrowRight size={15} />
          </Link>
        </div>

        <div className="locations-grid">
          {POPULAR_AREAS.map((area) => (
            <Link
              key={area.name}
              href={`/properties?q=${encodeURIComponent(area.q)}`}
              className="location-link-card"
            >
              <MapPin size={16} color="var(--accent-primary)" />
              <div>
                <strong>{area.name}</strong>
                <span>{area.state}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LandingFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="landing-band" id="faq">
      <div className="container" style={{ maxWidth: 820 }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <p className="landing-kicker">Common Questions</p>
          <h2 className="landing-heading">Everything you should know first.</h2>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    size={18}
                    style={{
                      flexShrink: 0,
                      transform: isOpen ? "rotate(180deg)" : "none",
                      transition: "transform 200ms",
                    }}
                  />
                </button>
                {isOpen && <p className="faq-answer">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FinalCtaBand() {
  return (
    <section className="landing-cta-band">
      <div className="container">
        <div className="landing-cta-inner">
          <img
            src="/brand/embassi-mark-light.png"
            alt="EMBASSI"
            className="cta-brand-mark"
          />
          <h2 className="landing-cta-title">
            Ready to find your next property — or sell the one you own?
          </h2>
          <p className="landing-cta-desc">
            Explore live verified listings with full photo galleries and video walkthroughs, or
            submit your property in a few calm minutes with no account required.
          </p>
          <div className="landing-hero-ctas" style={{ justifyContent: "center" }}>
            <Link
              href="/properties"
              className="btn btn-lg"
              style={{ background: "#fafaf8", color: "#141413" }}
            >
              Browse Properties
            </Link>
            <Link
              href="/list-property"
              className="btn btn-lg"
              style={{
                background: "transparent",
                color: "#fafaf8",
                border: "1px solid rgba(250,250,248,0.4)",
              }}
            >
              List a Property
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
