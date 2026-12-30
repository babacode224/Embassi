"use client";

// Slow-Motion Aerial Buildings Background Reel
// Mirrors the calm fade-in / fade-out motion loop of transform-data-hero.html
// using crisp local architectural photography (plus drop-in MP4 support if videoSrc is provided).

import React, { useEffect, useRef, useState } from "react";

const AERIAL_SLIDES = [
  {
    src: "/images/terrace-houses.jpg",
    alt: "Contemporary terrace townhouses seen from above",
    origin: "50% 42%",
  },
  {
    src: "/images/apartment-ext.jpg",
    alt: "Modern waterfront apartment tower overlooking the lagoon",
    origin: "46% 36%",
  },
  {
    src: "/images/commercial-plaza.jpg",
    alt: "Glass and limestone commercial plaza from an elevated view",
    origin: "54% 40%",
  },
  {
    src: "/images/duplex-ext.jpg",
    alt: "White contemporary detached duplex with tropical palms",
    origin: "48% 45%",
  },
  {
    src: "/images/pool-compound.jpg",
    alt: "Modern residential villa courtyard and lap pool",
    origin: "52% 48%",
  },
];

const SLIDE_DURATION_MS = 8200;

export function AerialBackgroundReel({ videoSrc }: { videoSrc?: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Image Ken Burns + soft crossfade loop (default, zero broken external links)
  useEffect(() => {
    if (videoSrc) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % AERIAL_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [videoSrc]);

  // Exact requestAnimationFrame opacity fade-loop from reference HTML when an MP4 is supplied
  useEffect(() => {
    if (!videoSrc || !videoRef.current) return;
    const v = videoRef.current;
    let raf: number | null = null;
    let fadingOut = false;
    const FADE = 320;

    function fade(to: number) {
      if (raf) cancelAnimationFrame(raf);
      const from = parseFloat(v.style.opacity || "0");
      let start: number | null = null;
      const step = (ts: number) => {
        if (start === null) start = ts;
        const p = Math.min((ts - start) / FADE, 1);
        v.style.opacity = String(from + (to - from) * p);
        if (p < 1) raf = requestAnimationFrame(step);
        else raf = null;
      };
      raf = requestAnimationFrame(step);
    }

    const onLoaded = () => {
      v.style.opacity = "0";
      fadingOut = false;
      v.play().catch(() => {});
      fade(1);
    };
    const onTime = () => {
      if (v.duration && !fadingOut && v.duration - v.currentTime <= 0.65) {
        fadingOut = true;
        fade(0);
      }
    };
    const onEnded = () => {
      if (raf) cancelAnimationFrame(raf);
      v.style.opacity = "0";
      window.setTimeout(() => {
        v.currentTime = 0;
        v.play().catch(() => {});
        fadingOut = false;
        fade(1);
      }, 100);
    };

    v.addEventListener("loadeddata", onLoaded);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("ended", onEnded);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      v.removeEventListener("loadeddata", onLoaded);
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("ended", onEnded);
    };
  }, [videoSrc]);

  return (
    <div className="hero-aerial-backdrop" aria-hidden="true">
      {videoSrc ? (
        <video
          ref={videoRef}
          className="hero-aerial-video"
          src={videoSrc}
          muted
          playsInline
          autoPlay
          preload="auto"
        />
      ) : (
        AERIAL_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt=""
              className={`hero-aerial-slide ${isActive ? "is-active" : ""} ${
                idx % 2 === 0 ? "pan-left" : "pan-right"
              }`}
              style={{ transformOrigin: slide.origin }}
            />
          );
        })
      )}
      <div className="hero-aerial-scrim" />
    </div>
  );
}
