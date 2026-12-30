"use client";

// M15 — Multi-Photo Drag-and-Drop Uploader (Strict 20-Photo Quota)

import React, { useRef, useState } from "react";
import { Upload, AlertCircle, ImagePlus } from "lucide-react";
import { MAX_PHOTOS, MIN_PHOTOS_TO_PUBLISH } from "@/data/reference";
import type { ListingPhoto } from "@/types/property";
import {
  computeRemainingPhotoSlots,
  hashBlobSha256,
  isDuplicatePhotoHash,
  validateImageDimensions,
  validatePhotoFileMeta,
} from "@/lib/photo-validator";
import { compressImageFile } from "@/lib/image-compressor";
import { useEmbassi } from "@/lib/store";

export function PhotoUploader({
  photos,
  onAddPhotos,
}: {
  photos: ListingPhoto[];
  onAddPhotos: (added: ListingPhoto[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progressText, setProgressText] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const { showToast } = useEmbassi();

  const remaining = computeRemainingPhotoSlots(photos.length);

  async function processFiles(fileList: FileList | File[]) {
    const incoming = Array.from(fileList);
    if (!incoming.length) return;
    setErrors([]);

    if (remaining <= 0) {
      showToast(`Maximum ${MAX_PHOTOS} photos reached. Remove one to upload another.`, {
        tone: "warning",
      });
      return;
    }

    let accepted = incoming;
    if (incoming.length > remaining) {
      const skipped = incoming.length - remaining;
      accepted = incoming.slice(0, remaining);
      showToast(
        `Maximum ${MAX_PHOTOS} photos per listing. ${skipped} extra photo${skipped > 1 ? "s were" : " was"} skipped.`,
        { tone: "warning" }
      );
    }

    setUploading(true);
    const localErrors: string[] = [];
    const results: ListingPhoto[] = [];
    const seenHashes = [...photos];

    for (let i = 0; i < accepted.length; i++) {
      const file = accepted[i];
      setProgressText(`Processing photo ${i + 1} of ${accepted.length}…`);

      const metaErr = validatePhotoFileMeta(file);
      if (metaErr) {
        localErrors.push(`${file.name}: ${metaErr}`);
        continue;
      }

      try {
        const sha256 = await hashBlobSha256(file);
        if (isDuplicatePhotoHash(sha256, seenHashes)) {
          localErrors.push(`${file.name}: Duplicate photo already in this gallery.`);
          continue;
        }

        const compressed = await compressImageFile(file);
        const dimErr = validateImageDimensions(compressed.width, compressed.height);
        if (dimErr) {
          localErrors.push(`${file.name}: ${dimErr}`);
          continue;
        }

        const nextOrder = seenHashes.length;
        const photo: ListingPhoto = {
          id: `ph-${Date.now()}-${i}-${Math.random().toString(16).slice(2, 6)}`,
          url: compressed.dataUrl,
          width: compressed.width,
          height: compressed.height,
          sizeBytes: compressed.sizeBytes,
          sha256,
          roomTag: nextOrder === 0 ? "Exterior" : "Living Room",
          caption: "",
          displayOrder: nextOrder,
          isCover: nextOrder === 0,
        };
        results.push(photo);
        seenHashes.push(photo);
      } catch (err) {
        localErrors.push(
          `${file.name}: ${err instanceof Error ? err.message : "Failed to process image."}`
        );
      }
    }

    setUploading(false);
    setProgressText("");
    setErrors(localErrors);

    if (results.length > 0) {
      onAddPhotos(results);
      showToast(
        `Added ${results.length} photo${results.length > 1 ? "s" : ""} (${photos.length + results.length} of ${MAX_PHOTOS}).`,
        { tone: "success" }
      );
    }

    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          marginBottom: 12,
        }}
      >
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 600 }}>Property Photos</h3>
          <p className="field-hint">
            Upload at least {MIN_PHOTOS_TO_PUBLISH} photos and up to a strict maximum of{" "}
            {MAX_PHOTOS}. JPG, PNG, WebP, or HEIC (max 10 MB each).
          </p>
        </div>
        <span
          className={`status-pill tabular ${
            photos.length >= MIN_PHOTOS_TO_PUBLISH ? "pill-success" : "pill-warning"
          }`}
          aria-live="polite"
        >
          {photos.length} of {MAX_PHOTOS} photos
        </span>
      </div>

      <div
        className={`dropzone ${dragging ? "dragging" : ""}`}
        onClick={() => remaining > 0 && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (e.dataTransfer.files) void processFiles(e.dataTransfer.files);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        aria-label="Upload property photos"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
          multiple
          hidden
          disabled={remaining === 0 || uploading}
          onChange={(e) => e.target.files && void processFiles(e.target.files)}
        />
        <div style={{ display: "inline-flex", color: "var(--text-secondary)", marginBottom: 10 }}>
          {remaining > 0 ? <Upload size={26} /> : <ImagePlus size={26} />}
        </div>
        <p style={{ fontSize: 14.5, fontWeight: 600, marginBottom: 4 }}>
          {uploading
            ? progressText
            : remaining > 0
            ? `Drag & drop photos here, or click to browse (${remaining} slots left)`
            : `Photo limit reached (${MAX_PHOTOS} of ${MAX_PHOTOS})`}
        </p>
        <p className="field-hint">
          Automatically compressed to sharp WebP · Duplicate images blocked via SHA-256 hash
        </p>
      </div>

      {errors.length > 0 && (
        <div
          style={{
            marginTop: 12,
            padding: 12,
            borderRadius: "var(--radius-sm)",
            background: "var(--status-danger-bg)",
            border: "1px solid #f4c7c3",
            color: "var(--status-danger)",
            fontSize: 12.5,
          }}
        >
          {errors.map((err, idx) => (
            <div key={idx} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
              <AlertCircle size={13} /> <span>{err}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
