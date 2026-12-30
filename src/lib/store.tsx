"use client";

// M12 — Persistent Client State Engine (React Context + localStorage)

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  SEED_AUDIT,
  SEED_INQUIRIES,
  SEED_KYC,
  SEED_LISTINGS,
  SEED_REPORTS,
  SEED_SELLERS,
} from "@/data/seed";
import type {
  AuditEntry,
  CurrencyCode,
  Inquiry,
  InquiryStatus,
  KycRequest,
  Listing,
  ListingReport,
  ListingStatus,
  ReportReason,
  SavedSearch,
  SellerProfile,
} from "@/types/property";

export type DemoRole = "BUYER" | "AGENT" | "ADMIN";

export interface ToastItem {
  id: string;
  message: string;
  tone?: "default" | "success" | "warning" | "error";
  undoLabel?: string;
  onUndo?: () => void;
}

interface PersistedState {
  listings: Listing[];
  sellers: SellerProfile[];
  inquiries: Inquiry[];
  reports: ListingReport[];
  kycRequests: KycRequest[];
  auditLogs: AuditEntry[];
  savedIds: string[];
  compareIds: string[];
  recentlyViewedIds: string[];
  savedSearches: SavedSearch[];
  displayCurrency: CurrencyCode;
  activeRole: DemoRole;
  currentUserId: string;
  isSignedIn: boolean;
}

const STORAGE_KEY = "embassi_state_v1";

function getInitialState(): PersistedState {
  return {
    listings: SEED_LISTINGS,
    sellers: SEED_SELLERS,
    inquiries: SEED_INQUIRIES,
    reports: SEED_REPORTS,
    kycRequests: SEED_KYC,
    auditLogs: SEED_AUDIT,
    savedIds: ["lst-1", "lst-3"],
    compareIds: ["lst-1", "lst-5"],
    recentlyViewedIds: ["lst-1", "lst-2"],
    savedSearches: [],
    displayCurrency: "NGN",
    activeRole: "AGENT",
    currentUserId: "sel-apex",
    isSignedIn: true,
  };
}

interface EmbassiContextValue extends PersistedState {
  hydrated: boolean;
  toasts: ToastItem[];
  showToast: (
    message: string,
    opts?: { tone?: ToastItem["tone"]; undoLabel?: string; onUndo?: () => void }
  ) => void;
  dismissToast: (id: string) => void;
  setDisplayCurrency: (code: CurrencyCode) => void;
  setDemoAccount: (role: DemoRole) => void;
  signOut: () => void;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  toggleSaved: (listingId: string) => void;
  toggleCompare: (listingId: string) => void;
  recordView: (listingId: string) => void;
  recordWhatsAppClick: (listingId: string) => void;
  addSavedSearch: (search: Omit<SavedSearch, "id" | "createdAt">) => void;
  removeSavedSearch: (id: string) => void;
  upsertListing: (listing: Listing) => void;
  updateListingStatus: (listingId: string, status: ListingStatus, reason?: string) => void;
  deleteListing: (listingId: string) => void;
  submitInquiry: (inquiry: Omit<Inquiry, "id" | "status" | "createdAt">) => void;
  updateInquiryStatus: (id: string, status: InquiryStatus, sellerNote?: string) => void;
  submitReport: (payload: {
    listingId: string;
    listingShortId: string;
    listingTitle: string;
    reason: ReportReason;
    details: string;
    reporterEmail?: string;
  }) => void;
  resolveReport: (id: string, status: "RESOLVED" | "DISMISSED") => void;
  reviewKyc: (id: string, status: "APPROVED" | "REJECTED") => void;
  resetDemoData: () => void;
  getSeller: (sellerId: string) => SellerProfile | undefined;
}

const EmbassiContext = createContext<EmbassiContextValue | null>(null);

export function EmbassiProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(getInitialState);
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Hydrate from localStorage safely on client
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        setState((prev) => ({
          ...prev,
          ...parsed,
          listings: parsed.listings?.length ? parsed.listings : SEED_LISTINGS,
          sellers: parsed.sellers?.length ? parsed.sellers : SEED_SELLERS,
        }));
      }
    } catch {
      // Ignore corrupt storage
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist updates safely (catch QuotaExceededError for large image uploads)
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Keep running in memory if localStorage quota fills up
    }
  }, [state, hydrated]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (
      message: string,
      opts?: { tone?: ToastItem["tone"]; undoLabel?: string; onUndo?: () => void }
    ) => {
      const id = `t-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, ...opts }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, opts?.onUndo ? 5500 : 3500);
    },
    []
  );

  const setDisplayCurrency = useCallback((code: CurrencyCode) => {
    setState((prev) => ({ ...prev, displayCurrency: code }));
  }, []);

  const setDemoAccount = useCallback(
    (role: DemoRole) => {
      const userId = role === "ADMIN" ? "sel-admin" : role === "AGENT" ? "sel-apex" : "sel-ngozi";
      setState((prev) => ({ ...prev, activeRole: role, currentUserId: userId, isSignedIn: true }));
      setAuthModalOpen(false);
      showToast(
        role === "ADMIN"
          ? "Switched to Admin Moderator (Sadiq Bello)"
          : role === "AGENT"
          ? "Switched to Verified Agent (Tunde Alabi)"
          : "Switched to Buyer / Owner Mode (Ngozi Eze)",
        { tone: "success" }
      );
    },
    [showToast]
  );

  const signOut = useCallback(() => {
    setState((prev) => ({ ...prev, isSignedIn: false }));
    showToast("Signed out of demo session");
  }, [showToast]);

  const toggleSaved = useCallback(
    (listingId: string) => {
      setState((prev) => {
        const exists = prev.savedIds.includes(listingId);
        const savedIds = exists
          ? prev.savedIds.filter((id) => id !== listingId)
          : [listingId, ...prev.savedIds];
        const listings = prev.listings.map((l) =>
          l.id === listingId
            ? { ...l, savesCount: Math.max(0, l.savesCount + (exists ? -1 : 1)) }
            : l
        );
        return { ...prev, savedIds, listings };
      });
    },
    []
  );

  const toggleCompare = useCallback(
    (listingId: string) => {
      let blocked = false;
      let added = false;
      setState((prev) => {
        const exists = prev.compareIds.includes(listingId);
        if (exists) {
          return { ...prev, compareIds: prev.compareIds.filter((id) => id !== listingId) };
        }
        if (prev.compareIds.length >= 4) {
          blocked = true;
          return prev;
        }
        added = true;
        return { ...prev, compareIds: [...prev.compareIds, listingId] };
      });
      if (blocked) {
        showToast("You can compare up to 4 properties side-by-side.", { tone: "warning" });
      } else if (added) {
        showToast("Added to comparison list", { tone: "success" });
      } else {
        showToast("Removed from comparison list");
      }
    },
    [showToast]
  );

  const recordView = useCallback((listingId: string) => {
    setState((prev) => {
      const recentlyViewedIds = [
        listingId,
        ...prev.recentlyViewedIds.filter((id) => id !== listingId),
      ].slice(0, 8);
      return { ...prev, recentlyViewedIds };
    });
  }, []);

  const recordWhatsAppClick = useCallback((listingId: string) => {
    setState((prev) => ({
      ...prev,
      listings: prev.listings.map((l) =>
        l.id === listingId ? { ...l, whatsappClicks: l.whatsappClicks + 1 } : l
      ),
    }));
  }, []);

  const addSavedSearch = useCallback(
    (search: Omit<SavedSearch, "id" | "createdAt">) => {
      const entry: SavedSearch = {
        ...search,
        id: `ss-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, savedSearches: [entry, ...prev.savedSearches] }));
      showToast(`Saved search "${search.label}"`, { tone: "success" });
    },
    [showToast]
  );

  const removeSavedSearch = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      savedSearches: prev.savedSearches.filter((s) => s.id !== id),
    }));
  }, []);

  const upsertListing = useCallback((listing: Listing) => {
    setState((prev) => {
      const exists = prev.listings.some((l) => l.id === listing.id);
      const nextListings = exists
        ? prev.listings.map((l) => (l.id === listing.id ? listing : l))
        : [listing, ...prev.listings];
      const audit: AuditEntry | null =
        listing.status === "PENDING_REVIEW"
          ? {
              id: `aud-${Date.now()}`,
              actorName: prev.sellers.find((s) => s.id === listing.sellerId)?.fullName ?? "Seller",
              action: "LISTING_SUBMITTED",
              target: `#${listing.shortId}`,
              detail: `Submitted "${listing.title}" with ${listing.photos.length} photos${
                listing.video ? " + YouTube tour" : ""
              }.`,
              createdAt: new Date().toISOString(),
            }
          : null;
      return {
        ...prev,
        listings: nextListings,
        auditLogs: audit ? [audit, ...prev.auditLogs] : prev.auditLogs,
      };
    });
  }, []);

  const updateListingStatus = useCallback(
    (listingId: string, status: ListingStatus, reason?: string) => {
      setState((prev) => {
        const target = prev.listings.find((l) => l.id === listingId);
        const listings = prev.listings.map((l) =>
          l.id === listingId
            ? {
                ...l,
                status,
                rejectionReason: reason ?? l.rejectionReason,
                publishedAt: status === "ACTIVE" ? l.publishedAt ?? new Date().toISOString() : l.publishedAt,
                updatedAt: new Date().toISOString(),
              }
            : l
        );
        const actor = prev.sellers.find((s) => s.id === prev.currentUserId)?.fullName ?? "Admin";
        const audit: AuditEntry = {
          id: `aud-${Date.now()}`,
          actorName: actor,
          action: `STATUS_${status}`,
          target: target ? `#${target.shortId}` : listingId,
          detail: reason ? reason : `Changed status to ${status.replace(/_/g, " ")}.`,
          createdAt: new Date().toISOString(),
        };
        return { ...prev, listings, auditLogs: [audit, ...prev.auditLogs] };
      });
    },
    []
  );

  const deleteListing = useCallback((listingId: string) => {
    setState((prev) => ({
      ...prev,
      listings: prev.listings.filter((l) => l.id !== listingId),
      savedIds: prev.savedIds.filter((id) => id !== listingId),
      compareIds: prev.compareIds.filter((id) => id !== listingId),
    }));
  }, []);

  const submitInquiry = useCallback(
    (payload: Omit<Inquiry, "id" | "status" | "createdAt">) => {
      const entry: Inquiry = {
        ...payload,
        id: `inq-${Date.now()}`,
        status: "NEW",
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        inquiries: [entry, ...prev.inquiries],
        listings: prev.listings.map((l) =>
          l.id === payload.listingId ? { ...l, inquiriesCount: l.inquiriesCount + 1 } : l
        ),
      }));
      showToast(
        payload.type === "INSPECTION"
          ? "Inspection request sent to seller!"
          : "Message sent to seller!",
        { tone: "success" }
      );
    },
    [showToast]
  );

  const updateInquiryStatus = useCallback(
    (id: string, status: InquiryStatus, sellerNote?: string) => {
      setState((prev) => ({
        ...prev,
        inquiries: prev.inquiries.map((inq) =>
          inq.id === id ? { ...inq, status, sellerNote: sellerNote ?? inq.sellerNote } : inq
        ),
      }));
      showToast(`Inquiry marked ${status.toLowerCase()}`, { tone: "success" });
    },
    [showToast]
  );

  const submitReport = useCallback(
    (payload: {
      listingId: string;
      listingShortId: string;
      listingTitle: string;
      reason: ReportReason;
      details: string;
      reporterEmail?: string;
    }) => {
      const report: ListingReport = {
        id: `rep-${Date.now()}`,
        ...payload,
        status: "OPEN",
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        reports: [report, ...prev.reports],
      }));
      showToast("Report submitted to EMBASSI Trust Team", { tone: "success" });
    },
    [showToast]
  );

  const resolveReport = useCallback((id: string, status: "RESOLVED" | "DISMISSED") => {
    setState((prev) => {
      const rep = prev.reports.find((r) => r.id === id);
      const reports = prev.reports.map((r) => (r.id === id ? { ...r, status } : r));
      const audit: AuditEntry = {
        id: `aud-${Date.now()}`,
        actorName: "Sadiq Bello",
        action: `REPORT_${status}`,
        target: rep ? `#${rep.listingShortId}` : id,
        detail: rep ? `Closed report (${rep.reason}).` : "Report updated.",
        createdAt: new Date().toISOString(),
      };
      return { ...prev, reports, auditLogs: [audit, ...prev.auditLogs] };
    });
  }, []);

  const reviewKyc = useCallback((id: string, status: "APPROVED" | "REJECTED") => {
    setState((prev) => {
      const req = prev.kycRequests.find((k) => k.id === id);
      const kycRequests = prev.kycRequests.map((k) => (k.id === id ? { ...k, status } : k));
      const sellers =
        status === "APPROVED" && req
          ? prev.sellers.map((s) => (s.id === req.sellerId ? { ...s, verificationTier: 2 as const } : s))
          : prev.sellers;
      const audit: AuditEntry = {
        id: `aud-${Date.now()}`,
        actorName: "Sadiq Bello",
        action: `KYC_${status}`,
        target: req?.sellerName ?? id,
        detail: `${status === "APPROVED" ? "Upgraded seller to Verified Tier 2." : "Declined KYC submission."}`,
        createdAt: new Date().toISOString(),
      };
      return { ...prev, kycRequests, sellers, auditLogs: [audit, ...prev.auditLogs] };
    });
  }, []);

  const resetDemoData = useCallback(() => {
    const fresh = getInitialState();
    setState(fresh);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    showToast("Demo data reset to factory seed", { tone: "success" });
  }, [showToast]);

  const getSeller = useCallback(
    (sellerId: string) => state.sellers.find((s) => s.id === sellerId),
    [state.sellers]
  );

  return (
    <EmbassiContext.Provider
      value={{
        ...state,
        hydrated,
        toasts,
        showToast,
        dismissToast,
        setDisplayCurrency,
        setDemoAccount,
        signOut,
        authModalOpen,
        setAuthModalOpen,
        toggleSaved,
        toggleCompare,
        recordView,
        recordWhatsAppClick,
        addSavedSearch,
        removeSavedSearch,
        upsertListing,
        updateListingStatus,
        deleteListing,
        submitInquiry,
        updateInquiryStatus,
        submitReport,
        resolveReport,
        reviewKyc,
        resetDemoData,
        getSeller,
      }}
    >
      {children}
    </EmbassiContext.Provider>
  );
}

export function useEmbassi() {
  const ctx = useContext(EmbassiContext);
  if (!ctx) throw new Error("useEmbassi must be used inside EmbassiProvider");
  return ctx;
}
