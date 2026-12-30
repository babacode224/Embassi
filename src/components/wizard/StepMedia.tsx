"use client";

// M38 — Wizard Step 3: 3–20 Photos Upload/Reorder + Live YouTube Video URL Validator

import React, { useState } from "react";
import { CheckCircle2, Trash2, AlertCircle, Video } from "lucide-react";
import type { Listing, ListingPhoto } from "@/types/property";
import { PhotoUploader } from "@/components/media/PhotoUploader";
import { PhotoGridManager } from "@/components/media/PhotoGridManager";
import { YouTubeTourPlayer } from "@/components/media/YouTubeTourPlayer";
import { validateYouTubeWithOEmbed } from "@/lib/youtube";
import { useEmbassi } from "@/lib/store";
import { MIN_PHOTOS_TO_PUBLISH } from "@/data/reference";

export function StepMedia({
  draft,
  onPatch,
}: {
  draft: Listing;
  onPatch: (patch: Partial<Listing>) => void;
}) {
  const { showToast } = useEmbassi();
  const [ytInput, setYtInput] = useState(draft.video?.canonicalUrl ?? "");
  const [ytLoading, setYtLoading] = useState(false);
  const [ytError, setYtError] = useState("");

  function handleAddPhotos(added: ListingPhoto[]) {
    const merged = [...draft.photos, ...added].map((p, idx) => ({
      ...p,
      displayOrder: idx,
      isCover: idx === 0,
    }));
    onPatch({ photos: merged });
  }

  function handleRemovePhoto(photoId: string) {
    if (draft.status === "ACTIVE" && draft.photos.length <= MIN_PHOTOS_TO_PUBLISH) {
      showToast(
        `Published listings require at least ${MIN_PHOTOS_TO_PUBLISH} photos. Add another first.`,
        { tone: "warning" }
      );
      return;
    }
    const previous = draft.photos;
    const next = previous
      .filter((p) => p.id !== photoId)
      .map((p, idx) => ({ ...p, displayOrder: idx, isCover: idx === 0 }));
    onPatch({ photos: next });
    showToast("Photo removed", {
      undoLabel: "Undo",
      onUndo: () => onPatch({ photos: previous }),
    });
  }

  async function handleValidateYouTube() {
    setYtError("");
    if (!ytInput.trim()) {
      setYtError("Paste a YouTube video link first.");
      return;
    }
    setYtLoading(true);
    const result = await validateYouTubeWithOEmbed(ytInput);
    setYtLoading(false);

    if (!result.ok || !result.video) {
      setYtError(result.error ?? "Invalid YouTube link.");
      return;
    }

    onPatch({ video: result.video });
    showToast("Valid YouTube video tour attached!", { tone: "success" });
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      <div>
        <PhotoUploader photos={draft.photos} onAddPhotos={handleAddPhotos} />
        <PhotoGridManager
          photos={draft.photos}
          onChange={(next) => onPatch({ photos: next })}
          onRemove={handleRemovePhoto}
        />
      </div>

      <hr className="divider" style={{ margin: 0 }} />

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
            <Video size={18} /> YouTube Video Tour (Optional)
          </h3>
          <p className="field-hint">
            Paste any public or unlisted YouTube link (watch, youtu.be, or Shorts). Rendered with a
            fast, privacy-enhanced player on your listing page.
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <input
            type="url"
            className="input"
            style={{ flex: 1, minWidth: 220 }}
            value={ytInput}
            onChange={(e) => {
              setYtInput(e.target.value);
              setYtError("");
            }}
            placeholder="https://youtu.be/abc123XYZ00 or https://www.youtube.com/watch?v=…"
            aria-label="YouTube video link"
          />
          <button
            type="button"
            className="btn btn-primary"
            disabled={ytLoading}
            onClick={() => void handleValidateYouTube()}
          >
            {ytLoading ? "Checking…" : draft.video ? "Update Video" : "Validate & Attach"}
          </button>
        </div>

        {ytError && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: 13,
              color: "var(--status-danger)",
            }}
          >
            <AlertCircle size={15} /> {ytError}
          </div>
        )}

        {draft.video && (
          <div className="surface-card" style={{ background: "var(--bg-canvas)" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
                marginBottom: 12,
              }}
            >
              <span className="verified-inline">
                <CheckCircle2 size={15} /> Valid YouTube video detected · ID{" "}
                <span className="tabular">{draft.video.youtubeVideoId}</span>
                {draft.video.isShort ? " (Short)" : ""}
              </span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ color: "var(--status-danger)" }}
                onClick={() => {
                  onPatch({ video: undefined });
                  setYtInput("");
                  showToast("Video tour removed");
                }}
              >
                <Trash2 size={14} /> Remove
              </button>
            </div>
            <YouTubeTourPlayer video={draft.video} fallbackPoster={draft.photos[0]?.url} />
          </div>
        )}
      </div>
    </div>
  );
}
