"use client";

// M35 — Account-Free Public Property Submission Form (Routes Straight to Hidden Admin Backend)

import React, { useState } from "react";
import Link from "next/link";
import { Check, CheckCircle2, ArrowRight } from "lucide-react";
import type { Listing } from "@/types/property";
import { MAX_PHOTOS, MIN_PHOTOS_TO_PUBLISH } from "@/data/reference";
import { useEmbassi } from "@/lib/store";
import { slugify } from "@/lib/seo";
import { StepSubmitter } from "@/components/wizard/StepSubmitter";
import { StepBasics } from "@/components/wizard/StepBasics";
import { StepSpecs } from "@/components/wizard/StepSpecs";
import { StepMedia } from "@/components/wizard/StepMedia";
import { StepPricingContact, StepReviewPublish } from "@/components/wizard/StepReviewPublish";

const STEPS = [
  "1. Your Info",
  "2. Property & Location",
  "3. Specs & Title",
  "4. Photos & Video",
  "5. Price & Submit",
];

function createEmptySubmission(): Listing {
  const shortNum = Math.floor(1000 + Math.random() * 9000);
  const now = new Date().toISOString();
  return {
    id: `lst-${Date.now()}`,
    shortId: `EM${shortNum}`,
    slug: "new-property",
    sellerId: "sel-ngozi",
    submitter: {
      fullName: "",
      companyName: "",
      email: "",
      phoneE164: "",
      role: "OWNER",
      additionalNotes: "",
    },
    category: "houses",
    subtype: "Detached Duplex",
    status: "SUBMITTED",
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
    verificationTier: 0,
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
  const { submitPublicProperty, showToast } = useEmbassi();
  const [step, setStep] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<{
    shortId: string;
    title: string;
    name: string;
    phone: string;
    email: string;
    photosCount: number;
    hasVideo: boolean;
  } | null>(null);
  const [draft, setDraft] = useState<Listing>(createEmptySubmission);

  function patchDraft(patch: Partial<Listing>) {
    setDraft((prev) => ({
      ...prev,
      ...patch,
      slug: patch.title ? slugify(patch.title) || prev.slug : prev.slug,
      updatedAt: new Date().toISOString(),
    }));
  }

  function handleSubmit() {
    const sub = draft.submitter;
    if (!sub?.fullName.trim() || !sub.email.trim() || !sub.phoneE164.trim()) {
      showToast("Please complete your Name, Email, and Phone/WhatsApp number.", { tone: "warning" });
      setStep(0);
      return;
    }
    if (draft.title.trim().length < 10) {
      showToast("Add a clear property title (10+ characters).", { tone: "warning" });
      setStep(1);
      return;
    }
    if (draft.description.trim().length < 30) {
      showToast("Add a helpful property description (30+ characters).", { tone: "warning" });
      setStep(2);
      return;
    }
    if (draft.photos.length < MIN_PHOTOS_TO_PUBLISH || draft.photos.length > MAX_PHOTOS) {
      showToast(
        `Please upload between ${MIN_PHOTOS_TO_PUBLISH} and ${MAX_PHOTOS} photos before submitting.`,
        { tone: "warning" }
      );
      setStep(3);
      return;
    }
    if (draft.priceAmount <= 0) {
      showToast("Please enter an asking sale price.", { tone: "warning" });
      setStep(4);
      return;
    }
    if (!confirmed) {
      showToast("Please confirm the accuracy declaration before submitting.", { tone: "warning" });
      return;
    }

    const finalListing: Listing = {
      ...draft,
      slug: slugify(draft.title),
      status: "SUBMITTED",
      ownershipConfirmedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    submitPublicProperty(finalListing);
    setSubmittedRef({
      shortId: finalListing.shortId,
      title: finalListing.title,
      name: sub.fullName,
      phone: sub.phoneE164,
      email: sub.email,
      photosCount: finalListing.photos.length,
      hasVideo: Boolean(finalListing.video),
    });
    showToast("Property submitted successfully!", { tone: "success" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (submittedRef) {
    return (
      <div className="container-wizard" style={{ padding: "16px" }}>
        <div className="submit-success-card">
          <div className="submit-success-icon">
            <CheckCircle2 size={28} />
          </div>
          <h1 className="page-title" style={{ marginBottom: 8 }}>
            Property Submission Received
          </h1>
          <p style={{ fontSize: 15, color: "var(--text-secondary)", maxWidth: "46ch", margin: "0 auto" }}>
            Thank you, <strong>{submittedRef.name}</strong>. Your property has been sent directly to
            the EMBASSI team. We will contact you via phone, WhatsApp, or email to confirm details
            before publishing it live.
          </p>

          <div
            className="surface-card"
            style={{
              textAlign: "left",
              marginTop: 24,
              background: "var(--bg-canvas)",
              display: "flex",
              flexDirection: "column",
              gap: 6,
              fontSize: 13.5,
            }}
          >
            <div>
              Reference ID: <strong className="tabular">#{submittedRef.shortId}</strong>
            </div>
            <div>
              Property: <strong>{submittedRef.title}</strong>
            </div>
            <div>
              Media attached:{" "}
              <strong className="tabular">
                {submittedRef.photosCount} photo{submittedRef.photosCount === 1 ? "" : "s"}
                {submittedRef.hasVideo ? " + YouTube Video Tour" : ""}
              </strong>
            </div>
            <div>
              We&apos;ll reach out to: <strong>{submittedRef.phone}</strong> · {submittedRef.email}
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10, marginTop: 24 }}>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setSubmittedRef(null);
                setDraft(createEmptySubmission());
                setConfirmed(false);
                setStep(0);
              }}
            >
              Submit Another Property
            </button>
            <Link href="/properties" className="btn btn-primary">
              Browse Live Listings <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-wizard" style={{ paddingBottom: 48 }}>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">List a Property</h1>
          <p className="page-subtitle">
            No account needed. Submit your property details, up to {MAX_PHOTOS} photos, and an
            optional YouTube video tour — our team will contact you before going live.
          </p>
        </div>
      </div>

      <div className="wizard-stepper" role="tablist" aria-label="Property submission steps">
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
        {step === 0 && <StepSubmitter draft={draft} onPatch={patchDraft} />}
        {step === 1 && <StepBasics draft={draft} onPatch={patchDraft} />}
        {step === 2 && <StepSpecs draft={draft} onPatch={patchDraft} />}
        {step === 3 && <StepMedia draft={draft} onPatch={patchDraft} />}
        {step === 4 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <StepPricingContact draft={draft} onPatch={patchDraft} />
            <hr className="divider" style={{ margin: 0 }} />
            <StepReviewPublish draft={draft} confirmed={confirmed} onConfirm={setConfirmed} />
          </div>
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
              onClick={() => {
                setStep((s) => Math.min(STEPS.length - 1, s + 1));
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Continue
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={handleSubmit}>
              Submit Property
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
