"use client";

// M22 — Horizontal Category Icon Filter Strip

import React from "react";
import {
  LayoutGrid,
  Home,
  Building2,
  MapPin,
  Store,
  Layers,
  PlayCircle,
  Sparkles,
} from "lucide-react";

export type QuickCategoryKey =
  | "all"
  | "houses"
  | "apartments"
  | "land"
  | "commercial"
  | "mixed-use"
  | "new-builds"
  | "video-tours";

const ITEMS: { key: QuickCategoryKey; label: string; icon: React.ReactNode }[] = [
  { key: "all", label: "All", icon: <LayoutGrid size={15} /> },
  { key: "houses", label: "Houses", icon: <Home size={15} /> },
  { key: "apartments", label: "Apartments", icon: <Building2 size={15} /> },
  { key: "land", label: "Land & Plots", icon: <MapPin size={15} /> },
  { key: "commercial", label: "Commercial", icon: <Store size={15} /> },
  { key: "mixed-use", label: "Mixed-Use", icon: <Layers size={15} /> },
  { key: "new-builds", label: "New Builds", icon: <Sparkles size={15} /> },
  { key: "video-tours", label: "Video Tours", icon: <PlayCircle size={15} /> },
];

export function CategoryStrip({
  active,
  onSelect,
  rightSlot,
}: {
  active: QuickCategoryKey;
  onSelect: (key: QuickCategoryKey) => void;
  rightSlot?: React.ReactNode;
}) {
  return (
    <div className="category-strip-wrap">
      <div className="category-strip" role="tablist" aria-label="Property categories">
        {ITEMS.map((item) => {
          const isActive = active === item.key;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`cat-tab ${isActive ? "active" : ""}`}
              onClick={() => onSelect(item.key)}
            >
              {isActive && <span className="cat-active-dot" aria-hidden="true" />}
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
      {rightSlot && <div style={{ flexShrink: 0 }}>{rightSlot}</div>}
    </div>
  );
}
