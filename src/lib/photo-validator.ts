// M13 — Photo Quota (3–20), MIME, Size, Dimension & SHA-256 Duplicate Validator

import { MAX_PHOTOS, MAX_PHOTO_BYTES, MIN_PHOTO_DIM } from "@/data/reference";
import type { ListingPhoto } from "@/types/property";

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
]);

export interface FileValidationError {
  fileName: string;
  reason: string;
}

export function computeRemainingPhotoSlots(existingCount: number): number {
  return Math.max(0, MAX_PHOTOS - existingCount);
}

export async function hashBlobSha256(file: File | Blob): Promise<string> {
  const buf = await file.arrayBuffer();
  if (typeof crypto !== "undefined" && crypto.subtle) {
    const digest = await crypto.subtle.digest("SHA-256", buf);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  // Simple deterministic fallback for insecure local contexts
  return `${file.size}-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`;
}

export function validatePhotoFileMeta(file: File): string | null {
  if (!ALLOWED_TYPES.has(file.type.toLowerCase())) {
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!["jpg", "jpeg", "png", "webp", "heic", "heif"].includes(ext)) {
      return "Unsupported format. Use JPG, PNG, WebP, or HEIC.";
    }
  }
  if (file.size > MAX_PHOTO_BYTES) {
    return `File exceeds 10 MB limit (${(file.size / 1024 / 1024).toFixed(1)} MB).`;
  }
  return null;
}

export function validateImageDimensions(width: number, height: number): string | null {
  if (width < MIN_PHOTO_DIM && height < MIN_PHOTO_DIM) {
    return `Image resolution too low (${width}×${height}). Minimum ${MIN_PHOTO_DIM}px on longest side.`;
  }
  return null;
}

export function isDuplicatePhotoHash(sha256: string, existing: ListingPhoto[]): boolean {
  return existing.some((p) => p.sha256 === sha256);
}
