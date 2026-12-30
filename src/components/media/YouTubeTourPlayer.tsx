"use client";

// M20 — Lazy Privacy-Enhanced YouTube Video Tour Facade Player

import React, { useState } from "react";
import { Play, ExternalLink, AlertCircle } from "lucide-react";
import type { ListingVideo } from "@/types/property";

export function YouTubeTourPlayer({
  video,
  fallbackPoster,
}: {
  video: ListingVideo;
  fallbackPoster?: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (video.validationStatus === "UNAVAILABLE" || video.validationStatus === "UNEMBEDDABLE") {
    return (
      <div
        className="surface-card"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          background: "var(--bg-subtle)",
          color: "var(--text-secondary)",
        }}
      >
        <AlertCircle size={18} />
        <span style={{ fontSize: 13.5 }}>
          Walkthrough video is currently unavailable on YouTube.{" "}
          <a
            href={video.canonicalUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "underline", color: "var(--text-primary)" }}
          >
            Try opening on YouTube
          </a>
        </span>
      </div>
    );
  }

  const poster = video.thumbnailUrl || fallbackPoster || "/images/duplex-ext.jpg";
  const autoplaySrc = `${video.embedUrl}${video.embedUrl.includes("?") ? "&" : "?"}autoplay=1`;

  return (
    <div>
      <div className={`yt-facade ${video.isShort ? "is-short" : ""}`}>
        {playing ? (
          <iframe
            src={autoplaySrc}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <>
            <img src={poster} alt={video.title} />
            <button
              type="button"
              className="yt-play-trigger"
              onClick={() => setPlaying(true)}
              aria-label={`Play video tour: ${video.title}`}
            >
              <span className="yt-play-circle">
                <Play size={24} fill="currentColor" style={{ marginLeft: 3 }} />
              </span>
              <div className="yt-caption-bar">
                <span>
                  {video.title}
                  {video.durationLabel ? ` · ${video.durationLabel}` : ""}
                </span>
                <span style={{ fontSize: 12, opacity: 0.85 }}>YouTube Tour</span>
              </div>
            </button>
          </>
        )}
      </div>

      <div
        style={{
          marginTop: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 12.5,
          color: "var(--text-muted)",
        }}
      >
        <span>
          Privacy-enhanced embed{video.channelName ? ` · ${video.channelName}` : ""}
        </span>
        <a
          href={video.canonicalUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "inline-flex", alignItems: "center", gap: 4, color: "var(--text-secondary)" }}
        >
          Open on YouTube <ExternalLink size={12} />
        </a>
      </div>
    </div>
  );
}
