"use client";

// M12 — Persistent Client State Engine with Cross-Tab Notification Sync

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  SEED_AUDIT,
  SEED_INQUIRIES,
  SEED_LISTINGS,
  SEED_NOTIFICATIONS,
  SEED_REPORTS,
  SEED_SELLERS,
} from "@/data/seed";
import type {
  AdminNote,
  AdminNotification,
  AuditEntry,
  CurrencyCode,
  Inquiry,
  InquiryStatus,
  Listing,
  ListingReport,
  ListingStatus,
  ReportReason,
  SavedSearch,
  SellerProfile,
} from "@/types/property";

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
  notifications: AdminNotification[];
  auditLogs: AuditEntry[];
  savedIds: string[];
  compareIds: string[];
  recentlyViewedIds: string[];
  savedSearches: SavedSearch[];
  displayCurrency: CurrencyCode;
}

const STORAGE_KEY = "embassi_state_v2";

function getInitialState(): PersistedState {
  return {
    listings: SEED_LISTINGS,
    sellers: SEED_SELLERS,
    inquiries: SEED_INQUIRIES,
    reports: SEED_REPORTS,
    notifications: SEED_NOTIFICATIONS,
    auditLogs: SEED_AUDIT,
    savedIds: ["lst-1", "lst-3"],
    compareIds: ["lst-1", "lst-5"],
    recentlyViewedIds: ["lst-1", "lst-2"],
    savedSearches: [],
    displayCurrency: "NGN",
  };
}

interface EmbassiContextValue extends PersistedState {
  hydrated: boolean;
  unreadNotificationsCount: number;
  toasts: ToastItem[];
  showToast: (
    message: string,
    opts?: { tone?: ToastItem["tone"]; undoLabel?: string; onUndo?: () => void }
  ) => void;
  dismissToast: (id: string) => void;
  setDisplayCurrency: (code: CurrencyCode) => void;
  toggleSaved: (listingId: string) => void;
  toggleCompare: (listingId: string) => void;
  recordView: (listingId: string) => void;
  recordWhatsAppClick: (listingId: string) => void;
  addSavedSearch: (search: Omit<SavedSearch, "id" | "createdAt">) => void;
  removeSavedSearch: (id: string) => void;
  submitPublicProperty: (listing: Listing) => void;
  updateListing: (listing: Listing, auditDetail?: string) => void;
  updateListingStatus: (listingId: string, status: ListingStatus, reason?: string) => void;
  setListingVerification: (listingId: string, tier: 0 | 1 | 2) => void;
  addAdminNote: (listingId: string, text: string) => void;
  markSubmissionRead: (listingId: string) => void;
  markAllNotificationsRead: () => void;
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
  resetDemoData: () => void;
  getSeller: (sellerId: string) => SellerProfile | undefined;
}

const EmbassiContext = createContext<EmbassiContextValue | null>(null);

export function EmbassiProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(getInitialState);
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Hydrate from localStorage on client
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
          notifications: parsed.notifications ?? SEED_NOTIFICATIONS,
        }));
      }
    } catch {
      // ignore corrupt storage
    } finally {
      setHydrated(true);
    }
  }, []);

  // Cross-tab live sync: when a user submits in Tab A, Admin Backend in Tab B updates immediately!
  useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as PersistedState;
          setState(parsed);
        } catch {
          // ignore
        }
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Persist updates safely
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // continue in memory if quota exceeded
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
      }, opts?.onUndo ? 5500 : 3800);
    },
    []
  );

  const setDisplayCurrency = useCallback((code: CurrencyCode) => {
    setState((prev) => ({ ...prev, displayCurrency: code }));
  }, []);

  const toggleSaved = useCallback((listingId: string) => {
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
  }, []);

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

  // Public no-account form submission -> lands straight in Admin Inbox with unread alert!
  const submitPublicProperty = useCallback((listing: Listing) => {
    const submitted: Listing = {
      ...listing,
      status: "SUBMITTED",
      isUnreadSubmission: true,
      verificationTier: 0,
      adminNotes: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const notif: AdminNotification = {
      id: `notif-${Date.now()}`,
      type: "NEW_SUBMISSION",
      title: `New property submitted (#${submitted.shortId})`,
      message: `${submitted.submitter?.fullName ?? "Owner"}${
        submitted.submitter?.companyName ? ` (${submitted.submitter.companyName})` : ""
      } submitted "${submitted.title}".`,
      targetId: submitted.id,
      read: false,
      createdAt: new Date().toISOString(),
    };
    const audit: AuditEntry = {
      id: `aud-${Date.now()}`,
      actorName: submitted.submitter?.fullName ?? "Public Submitter",
      action: "SUBMISSION_RECEIVED",
      target: `#${submitted.shortId}`,
      detail: `Submitted "${submitted.title}" (${submitted.photos.length} photos${
        submitted.video ? " + YouTube tour" : ""
      }). Awaiting admin contact & review.`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      listings: [submitted, ...prev.listings],
      notifications: [notif, ...prev.notifications],
      auditLogs: [audit, ...prev.auditLogs],
    }));
  }, []);

  // Admin full edit/update of any listing or submission
  const updateListing = useCallback((listing: Listing, auditDetail?: string) => {
    setState((prev) => {
      const updated = { ...listing, updatedAt: new Date().toISOString() };
      const listings = prev.listings.map((l) => (l.id === listing.id ? updated : l));
      const audit: AuditEntry = {
        id: `aud-${Date.now()}`,
        actorName: "EMBASSI Admin",
        action: "LISTING_UPDATED",
        target: `#${listing.shortId}`,
        detail: auditDetail ?? `Updated details for "${listing.title}".`,
        createdAt: new Date().toISOString(),
      };
      return { ...prev, listings, auditLogs: [audit, ...prev.auditLogs] };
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
                isUnreadSubmission: false,
                rejectionReason: reason ?? l.rejectionReason,
                publishedAt:
                  status === "ACTIVE" ? l.publishedAt ?? new Date().toISOString() : l.publishedAt,
                updatedAt: new Date().toISOString(),
              }
            : l
        );
        const label =
          status === "ACTIVE"
            ? "PUSHED_LIVE"
            : status === "HIDDEN"
            ? "HIDDEN_DELISTED"
            : `STATUS_${status}`;
        const audit: AuditEntry = {
          id: `aud-${Date.now()}`,
          actorName: "EMBASSI Admin",
          action: label,
          target: target ? `#${target.shortId}` : listingId,
          detail: reason
            ? reason
            : status === "ACTIVE"
            ? "Approved & pushed live to public marketplace."
            : status === "HIDDEN"
            ? "Delisted / hidden from public storefront."
            : `Marked as ${status.replace(/_/g, " ")}.`,
          createdAt: new Date().toISOString(),
        };
        return { ...prev, listings, auditLogs: [audit, ...prev.auditLogs] };
      });
    },
    []
  );

  const setListingVerification = useCallback((listingId: string, tier: 0 | 1 | 2) => {
    setState((prev) => {
      const target = prev.listings.find((l) => l.id === listingId);
      const listings = prev.listings.map((l) =>
        l.id === listingId ? { ...l, verificationTier: tier, updatedAt: new Date().toISOString() } : l
      );
      const audit: AuditEntry = {
        id: `aud-${Date.now()}`,
        actorName: "EMBASSI Admin",
        action: "VERIFICATION_CHANGED",
        target: target ? `#${target.shortId}` : listingId,
        detail: `Set verification badge to Tier ${tier}.`,
        createdAt: new Date().toISOString(),
      };
      return { ...prev, listings, auditLogs: [audit, ...prev.auditLogs] };
    });
  }, []);

  const addAdminNote = useCallback((listingId: string, text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const note: AdminNote = {
      id: `an-${Date.now()}`,
      author: "EMBASSI Admin",
      text: clean,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => {
      const target = prev.listings.find((l) => l.id === listingId);
      const listings = prev.listings.map((l) =>
        l.id === listingId
          ? { ...l, adminNotes: [note, ...(l.adminNotes ?? [])], isUnreadSubmission: false }
          : l
      );
      const audit: AuditEntry = {
        id: `aud-${Date.now()}`,
        actorName: "EMBASSI Admin",
        action: "ADMIN_QUERY_NOTE",
        target: target ? `#${target.shortId}` : listingId,
        detail: clean,
        createdAt: new Date().toISOString(),
      };
      return { ...prev, listings, auditLogs: [audit, ...prev.auditLogs] };
    });
  }, []);

  const markSubmissionRead = useCallback((listingId: string) => {
    setState((prev) => ({
      ...prev,
      listings: prev.listings.map((l) =>
        l.id === listingId ? { ...l, isUnreadSubmission: false } : l
      ),
      notifications: prev.notifications.map((n) =>
        n.targetId === listingId ? { ...n, read: true } : n
      ),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      listings: prev.listings.map((l) => ({ ...l, isUnreadSubmission: false })),
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const deleteListing = useCallback((listingId: string) => {
    setState((prev) => {
      const target = prev.listings.find((l) => l.id === listingId);
      const audit: AuditEntry = {
        id: `aud-${Date.now()}`,
        actorName: "EMBASSI Admin",
        action: "DELETED",
        target: target ? `#${target.shortId}` : listingId,
        detail: target ? `Permanently deleted "${target.title}".` : "Listing deleted.",
        createdAt: new Date().toISOString(),
      };
      return {
        ...prev,
        listings: prev.listings.filter((l) => l.id !== listingId),
        savedIds: prev.savedIds.filter((id) => id !== listingId),
        compareIds: prev.compareIds.filter((id) => id !== listingId),
        notifications: prev.notifications.filter((n) => n.targetId !== listingId),
        auditLogs: [audit, ...prev.auditLogs],
      };
    });
  }, []);

  const submitInquiry = useCallback(
    (payload: Omit<Inquiry, "id" | "status" | "createdAt">) => {
      const entry: Inquiry = {
        ...payload,
        id: `inq-${Date.now()}`,
        status: "NEW",
        createdAt: new Date().toISOString(),
      };
      const notif: AdminNotification = {
        id: `notif-${Date.now()}`,
        type: "NEW_INQUIRY",
        title: `New buyer ${payload.type.toLowerCase()} (#${payload.listingShortId})`,
        message: `${payload.buyerName} inquired about "${payload.listingTitle}".`,
        targetId: entry.id,
        read: false,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        inquiries: [entry, ...prev.inquiries],
        notifications: [notif, ...prev.notifications],
        listings: prev.listings.map((l) =>
          l.id === payload.listingId ? { ...l, inquiriesCount: l.inquiriesCount + 1 } : l
        ),
      }));
      showToast(
        payload.type === "INSPECTION"
          ? "Inspection request sent! Our team will confirm shortly."
          : "Message received! Our team will follow up shortly.",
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
      const notif: AdminNotification = {
        id: `notif-${Date.now()}`,
        type: "NEW_REPORT",
        title: `Listing flagged (#${payload.listingShortId})`,
        message: `${payload.reason} — ${payload.listingTitle}`,
        targetId: report.id,
        read: false,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        reports: [report, ...prev.reports],
        notifications: [notif, ...prev.notifications],
      }));
      showToast("Report sent to EMBASSI review team", { tone: "success" });
    },
    [showToast]
  );

  const resolveReport = useCallback((id: string, status: "RESOLVED" | "DISMISSED") => {
    setState((prev) => {
      const rep = prev.reports.find((r) => r.id === id);
      const reports = prev.reports.map((r) => (r.id === id ? { ...r, status } : r));
      const audit: AuditEntry = {
        id: `aud-${Date.now()}`,
        actorName: "EMBASSI Admin",
        action: `REPORT_${status}`,
        target: rep ? `#${rep.listingShortId}` : id,
        detail: rep ? `Closed report (${rep.reason}).` : "Report updated.",
        createdAt: new Date().toISOString(),
      };
      return { ...prev, reports, auditLogs: [audit, ...prev.auditLogs] };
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

  const unreadNotificationsCount = state.notifications.filter((n) => !n.read).length;

  return (
    <EmbassiContext.Provider
      value={{
        ...state,
        hydrated,
        unreadNotificationsCount,
        toasts,
        showToast,
        dismissToast,
        setDisplayCurrency,
        toggleSaved,
        toggleCompare,
        recordView,
        recordWhatsAppClick,
        addSavedSearch,
        removeSavedSearch,
        submitPublicProperty,
        updateListing,
        updateListingStatus,
        setListingVerification,
        addAdminNote,
        markSubmissionRead,
        markAllNotificationsRead,
        deleteListing,
        submitInquiry,
        updateInquiryStatus,
        submitReport,
        resolveReport,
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
