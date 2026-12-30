"use client";

// M16 — Photo Reorder (Drag + Keyboard), Cover Selector & Room Tag / Caption Editor

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Star, X } from "lucide-react";
import { PHOTO_ROOM_TAGS } from "@/data/reference";
import type { ListingPhoto, PhotoRoomTag } from "@/types/property";

function normalize(list: ListingPhoto[]): ListingPhoto[] {
  return list.map((p, idx) => ({
    ...p,
    displayOrder: idx,
    isCover: idx === 0,
  }));
}

export function PhotoGridManager({
  photos,
  onChange,
  onRemove,
}: {
  photos: ListingPhoto[];
  onChange: (next: ListingPhoto[]) => void;
  onRemove: (photoId: string) => void;
}) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  if (!photos.length) return null;

  function movePhoto(from: number, to: number) {
    if (to < 0 || to >= photos.length || from === to) return;
    const copy = [...photos];
    const [item] = copy.splice(from, 1);
    copy.splice(to, 0, item);
    onChange(normalize(copy));
  }

  function setAsCover(index: number) {
    movePhoto(index, 0);
  }

  function updateMeta(id: string, patch: Partial<Pick<ListingPhoto, "roomTag" | "caption">>) {
    onChange(photos.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }

  return (
    <div className="photo-manager-grid" aria-label="Uploaded property photos">
      {photos.map((photo, index) => (
        <div
          key={photo.id}
          className="photo-tile"
          draggable
          onDragStart={() => setDragIndex(index)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => {
            if (dragIndex !== null) movePhoto(dragIndex, index);
            setDragIndex(null);
          }}
        >
          <div className="photo-tile-img-wrap">
            <img src={photo.url} alt={photo.caption || photo.roomTag || `Photo ${index + 1}`} />
            {index === 0 ? (
              <span className="cover-tag">Cover</span>
            ) : (
              <span className="cover-tag" style={{ background: "rgba(20,20,19,0.72)" }}>
                #{index + 1}
              </span>
            )}
            <button
              type="button"
              className="tile-remove-btn"
              onClick={() => onRemove(photo.id)}
              aria-label={`Remove photo ${index + 1}`}
            >
              <X size={13} />
            </button>
          </div>

          <div className="photo-tile-controls">
            <select
              className="select"
              style={{ padding: "5px 7px", fontSize: 12 }}
              value={photo.roomTag ?? "Exterior"}
              onChange={(e) => updateMeta(photo.id, { roomTag: e.target.value as PhotoRoomTag })}
              aria-label="Room tag"
            >
              {PHOTO_ROOM_TAGS.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>

            <input
              type="text"
              className="input"
              style={{ padding: "5px 7px", fontSize: 12 }}
              placeholder="Short caption (optional)"
              maxLength={80}
              value={photo.caption ?? ""}
              onChange={(e) => updateMeta(photo.id, { caption: e.target.value })}
              aria-label="Photo caption"
            />

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 4 }}>
              <div style={{ display: "flex", gap: 4 }}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  style={{ height: 26, width: 26, padding: 0 }}
                  disabled={index === 0}
                  onClick={() => movePhoto(index, index - 1)}
                  aria-label="Move photo left"
                >
                  <ArrowLeft size={12} />
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  style={{ height: 26, width: 26, padding: 0 }}
                  disabled={index === photos.length - 1}
                  onClick={() => movePhoto(index, index + 1)}
                  aria-label="Move photo right"
                >
                  <ArrowRight size={12} />
                </button>
              </div>
              {index !== 0 && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ height: 26, padding: "0 7px", fontSize: 11.5 }}
                  onClick={() => setAsCover(index)}
                >
                  <Star size={11} /> Cover
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
