"use client";

// M35 — 5-Step Seller Listing Wizard Shell, Progress Stepper & Draft Autosave

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, Save } from "lucide-react";
import type { Listing } from "@/types/property";
import { MAX_PHOTOS, MIN_PHOTOS_TO_PUBLISH } from "@/data/reference";
import { useEmbassi } from "@/lib/store";
import { slugify } from "@/lib/seo";
import { StepBasics } from "@/components/wizard/StepBasics";
import { StepSpecs } from "@/components/wizard/StepSpecs";
import { StepMedia } from "@/components/wizard/StepMedia";
import { StepPricingContact, StepReviewPublish } from "@/components/wizard/StepReviewPublish";

const STEPS = [
  "1. Basics & Location",
  "2. Specs & Title",
  "3. Photos & Video",
  "4. Pricing & Contact",
  "5. Review & Publish",
];

function createEmptyDraft(sellerId: string): Listing {
  const shortNum = Math.floor(1000 + Math.random() * 9000);
  const now = new Date().toISOString();
  return {
    id: `lst-${Date.now()}`,
    shortId: `EM${shortNum}`,
    slug: "new-property",
    sellerId,
    category: "houses",
    subtype: "Detached Duplex",
    status: "DRAFT",
    title: "",
    description: "",
    priceAmount: 0,
    currency: "NGN",
    isNegotiable: true,
    location: {
      country: "Nigeria",
      state: "Lagos",
      cityLga: "Eti-Osa",
      neighborhood: "Lekki Phase 1",
      showExactLocation: false,
      latitude: 6.4478,
      longitude: 3.4723,
      landmarks: [],
    },
    specs: {
      bedrooms: 4,
      bathrooms: 4,
      parkingSpaces: 3,
      landAreaValue: 500,
      landAreaUnit: "sqm",
      buildingCondition: "New Build",
      titleDocument: "Certificate of Occupancy (C of O)",
    },
    amenities: [],
    photos: [],
    verificationTier: 1,
    contactPreferences: {
      allowWhatsApp: true,
      allowCalls: true,
      allowInspection: true,
    },
    viewsCount: 0,
    savesCount: 0,
    inquiriesCount: 0,
    whatsappClicks: 0,
    createdAt: now,
    updatedAt: now,
  };
}

export function ListingWizard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit");
  const { listings, currentUserId, upsertListing, showToast } = useEmbassi();

  const [step, setStep] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const [draft, setDraft] = useState<Listing>(() => {
    if (editId) {
      const existing = listings.find((l) => l.id === editId);
      if (existing) return existing;
    }
    return createEmptyDraft(currentUserId);
  });

  useEffect(() => {
    if (editId) {
      const found = listings.find((l) => l.id === editId);
      if (found) setDraft(found);
    }
  }, [editId, listings]);

  function patchDraft(patch: Partial<Listing>) {
    setDraft((prev) => ({
      ...prev,
      ...patch,
      slug: patch.title ? slugify(patch.title) || prev.slug : prev.slug,
      updatedAt: new Date().toISOString(),
    }));
  }

  function handleSaveDraft() {
    upsertListing({
      ...draft,
      slug: slugify(draft.title || "draft-property"),
      status: draft.status === "ACTIVE" ? "ACTIVE" : "DRAFT",
    });
    showToast("Draft saved to Seller Dashboard", { tone: "success" });
  }

  function handleSubmit() {
    if (draft.title.trim().length < 10) {
      showToast("Add a clear listing title (10+ characters).", { tone: "warning" });
      setStep(0);
      return;
    }
    if (draft.description.trim().length < 30) {
      showToast("Add a helpful property description (30+ characters).", { tone: "warning" });
      setStep(1);
      return;
    }
    if (draft.photos.length < MIN_PHOTOS_TO_PUBLISH || draft.photos.length > MAX_PHOTOS) {
      showToast(
        `Please attach between ${MIN_PHOTOS_TO_PUBLISH} and ${MAX_PHOTOS} photos before publishing.`,
        { tone: "warning" }
      );
      setStep(2);
      return;
    }
    if (draft.priceAmount <= 0) {
      showToast("Please enter a valid sale price.", { tone: "warning" });
      setStep(3);
      return;
    }
    if (!confirmed) {
      showToast("Please check the ownership accuracy declaration.", { tone: "warning" });
      return;
    }

    const finalListing: Listing = {
      ...draft,
      slug: slugify(draft.title),
      status: "PENDING_REVIEW",
      ownershipConfirmedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    upsertListing(finalListing);
    showToast(`Listing #${finalListing.shortId} submitted for Admin Review!`, {
      tone: "success",
    });
    router.push("/dashboard/listings?tab=PENDING_REVIEW");
  }

  return (
    <div className="container-wizard" style={{ paddingBottom: 48 }}>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">{editId ? "Edit Property Listing" : "List a Property"}</h1>
          <p className="page-subtitle">
            Upload up to {MAX_PHOTOS} crisp photos and an optional YouTube walkthrough video.
          </p>
        </div>
        <button type="button" className="btn btn-outline btn-sm" onClick={handleSaveDraft}>
          <Save size={14} /> Save Draft
        </button>
      </div>

      <div className="wizard-stepper" role="tablist" aria-label="Listing steps">
        {STEPS.map((label, idx) => (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={step === idx}
            className={`wizard-step-btn ${step === idx ? "active" : idx < step ? "done" : ""}`}
            onClick={() => setStep(idx)}
          >
            {idx < step && <Check size={14} />}
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="wizard-card">
        {step === 0 && <StepBasics draft={draft} onPatch={patchDraft} />}
        {step === 1 && <StepSpecs draft={draft} onPatch={patchDraft} />}
        {step === 2 && <StepMedia draft={draft} onPatch={patchDraft} />}
        {step === 3 && <StepPricingContact draft={draft} onPatch={patchDraft} />}
        {step === 4 && (
          <StepReviewPublish draft={draft} confirmed={confirmed} onConfirm={setConfirmed} />
        )}

        <div className="wizard-footer-bar">
          <button
            type="button"
            className="btn btn-outline"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            Back
          </button>

          <span className="field-hint tabular">
            Step {step + 1} of {STEPS.length}
          </span>

          {step < STEPS.length - 1 ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
            >
              Save & Continue
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={handleSubmit}>
              Submit for Review
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
