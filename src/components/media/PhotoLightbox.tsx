"use client";

// M18 — Fullscreen 20-Photo Cinema Lightbox (Keyboard Arrows, Zoom & Thumbnail Scrubber)

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import type { ListingPhoto } from "@/types/property";

export function PhotoLightbox({
  photos,
  openIndex,
  onClose,
}: {
  photos: ListingPhoto[];
  openIndex: number | null;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(openIndex ?? 0);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (openIndex !== null) {
      setIndex(openIndex);
      setZoomed(false);
    }
  }, [openIndex]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        setIndex((i) => (i + 1) % photos.length);
        setZoomed(false);
      }
      if (e.key === "ArrowLeft") {
        setIndex((i) => (i - 1 + photos.length) % photos.length);
        setZoomed(false);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [openIndex, photos.length, onClose]);

  if (openIndex === null || !photos.length) return null;

  const active = photos[index] ?? photos[0];

  return (
    <div className="lightbox-overlay" role="dialog" aria-modal="true" aria-label="Property gallery">
      <div className="lightbox-topbar">
        <div className="tabular" style={{ fontSize: 14, fontWeight: 600 }}>
          {index + 1} / {photos.length}
          {active.roomTag && (
            <span style={{ marginLeft: 12, color: "rgba(255,255,255,0.68)", fontWeight: 400 }}>
              {active.roomTag}
              {active.caption ? ` — ${active.caption}` : ""}
            </span>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            type="button"
            className="lightbox-nav-btn"
            style={{ position: "static", transform: "none", width: 36, height: 36 }}
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? "Zoom out" : "Zoom in"}
          >
            {zoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
          </button>
          <button
            type="button"
            className="lightbox-nav-btn"
            style={{ position: "static", transform: "none", width: 36, height: 36 }}
            onClick={onClose}
            aria-label="Close gallery"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="lightbox-stage">
        {photos.length > 1 && (
          <button
            type="button"
            className="lightbox-nav-btn lightbox-prev"
            onClick={() => {
              setIndex((i) => (i - 1 + photos.length) % photos.length);
              setZoomed(false);
            }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={22} />
          </button>
        )}

        <img
          src={active.url}
          alt={active.caption || active.roomTag || `Photo ${index + 1}`}
          className={`lightbox-img ${zoomed ? "zoomed" : ""}`}
          onClick={() => setZoomed((z) => !z)}
        />

        {photos.length > 1 && (
          <button
            type="button"
            className="lightbox-nav-btn lightbox-next"
            onClick={() => {
              setIndex((i) => (i + 1) % photos.length);
              setZoomed(false);
            }}
            aria-label="Next photo"
          >
            <ChevronRight size={22} />
          </button>
        )}
      </div>

      <div className="lightbox-thumbs" aria-label="Gallery thumbnails">
        {photos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            className={`lightbox-thumb ${idx === index ? "active" : ""}`}
            onClick={() => {
              setIndex(idx);
              setZoomed(false);
            }}
            aria-label={`Jump to photo ${idx + 1}`}
          >
            <img src={photo.url} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
