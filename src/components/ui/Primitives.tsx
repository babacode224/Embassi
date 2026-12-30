"use client";

// M05 — Reusable Editorial UI Primitives (Badges, Status Pills, Modal, Empty State, Toasts)

import React, { useEffect } from "react";
import { Check, X, AlertTriangle, Info } from "lucide-react";
import type { ListingStatus } from "@/types/property";
import { useEmbassi } from "@/lib/store";

export function VerifiedBadge({ tier }: { tier: 0 | 1 | 2 }) {
  if (tier === 0) return null;
  const label = tier === 2 ? "Verified Title" : "Verified";
  return (
    <span
      className="verified-inline"
      title={
        tier === 2
          ? "Seller identity & property documentation sighted by EMBASSI"
          : "Identity-verified seller"
      }
    >
      <Check size={13} strokeWidth={2.5} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function StatusPill({ status }: { status: ListingStatus }) {
  const map: Record<ListingStatus, { label: string; cls: string }> = {
    ACTIVE: { label: "Active", cls: "pill-success" },
    DRAFT: { label: "Draft", cls: "pill-neutral" },
    PENDING_REVIEW: { label: "Pending Review", cls: "pill-warning" },
    CHANGES_REQUESTED: { label: "Changes Requested", cls: "pill-danger" },
    UNDER_OFFER: { label: "Under Offer", cls: "pill-warning" },
    SOLD: { label: "Sold", cls: "pill-sold" },
    REJECTED: { label: "Rejected", cls: "pill-danger" },
    ARCHIVED: { label: "Archived", cls: "pill-neutral" },
  };
  const info = map[status];
  return <span className={`status-pill ${info.cls}`}>{info.label}</span>;
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 540,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: number;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div
        className="modal-panel"
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2 className="modal-title">{title}</h2>
            {subtitle && <p className="modal-subtitle">{subtitle}</p>}
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="empty-state">
      {icon && <div className="empty-icon">{icon}</div>}
      <h3 className="empty-title">{title}</h3>
      <p className="empty-desc">{description}</p>
      {action && <div className="empty-action">{action}</div>}
    </div>
  );
}

export function ToastViewport() {
  const { toasts, dismissToast } = useEmbassi();
  if (!toasts.length) return null;
  return (
    <div className="toast-viewport" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast-item toast-${t.tone ?? "default"}`}>
          <span className="toast-icon">
            {t.tone === "success" ? (
              <Check size={15} />
            ) : t.tone === "warning" || t.tone === "error" ? (
              <AlertTriangle size={15} />
            ) : (
              <Info size={15} />
            )}
          </span>
          <span className="toast-msg">{t.message}</span>
          {t.onUndo && (
            <button
              type="button"
              className="toast-undo"
              onClick={() => {
                t.onUndo?.();
                dismissToast(t.id);
              }}
            >
              {t.undoLabel ?? "Undo"}
            </button>
          )}
          <button
            type="button"
            className="toast-close"
            onClick={() => dismissToast(t.id)}
            aria-label="Dismiss"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
