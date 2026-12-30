"use client";

// M17 — Asymmetric 5-Photo Editorial Gallery Mosaic

import React from "react";
import { Images, PlayCircle } from "lucide-react";
import type { ListingPhoto } from "@/types/property";

export function GalleryMosaic({
  photos,
  title,
  hasVideo,
  onOpenLightbox,
  onJumpToVideo,
}: {
  photos: ListingPhoto[];
  title: string;
  hasVideo: boolean;
  onOpenLightbox: (index: number) => void;
  onJumpToVideo: () => void;
}) {
  const ordered = [...photos].sort((a, b) => a.displayOrder - b.displayOrder);
  const hero = ordered[0];
  const sidePhotos = ordered.slice(1, 5);
  const twoUp = sidePhotos.length <= 2;

  if (!hero) return null;

  return (
    <div className="mosaic-grid">
      <button
        type="button"
        className="mosaic-hero"
        onClick={() => onOpenLightbox(0)}
        aria-label={`View cover photo of ${title}`}
      >
        <img src={hero.url} alt={hero.caption || title} />
      </button>

      {sidePhotos.length > 0 && (
        <div className={`mosaic-side ${twoUp ? "two-up" : ""}`}>
          {sidePhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              className="mosaic-tile"
              onClick={() => onOpenLightbox(idx + 1)}
              aria-label={`View photo ${idx + 2} of ${ordered.length}`}
            >
              <img src={photo.url} alt={photo.caption || `${title} view ${idx + 2}`} />
            </button>
          ))}
        </div>
      )}

      <div className="mosaic-actions">
        <button
          type="button"
          className="mosaic-chip-btn tabular"
          onClick={() => onOpenLightbox(0)}
        >
          <Images size={15} />
          <span>Show all {ordered.length} photos</span>
        </button>
        {hasVideo && (
          <button
            type="button"
            className="mosaic-chip-btn"
            onClick={onJumpToVideo}
          >
            <PlayCircle size={15} />
            <span>Video Tour (YouTube)</span>
          </button>
        )}
      </div>
    </div>
  );
}
