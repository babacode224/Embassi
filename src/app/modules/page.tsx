"use client";

// M49 — Interactive 50-Module Architecture Explorer

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Check, ArrowUpRight, Search } from "lucide-react";
import { EMBASSI_MODULES } from "@/data/modules";

export default function ModulesPage() {
  const [layer, setLayer] = useState("All");
  const [q, setQ] = useState("");

  const layers = ["All", ...Array.from(new Set(EMBASSI_MODULES.map((m) => m.layer)))];

  const visible = useMemo(() => {
    const query = q.trim().toLowerCase();
    return EMBASSI_MODULES.filter((m) => {
      if (layer !== "All" && m.layer !== layer) return false;
      if (query) {
        return `${m.id} ${m.title} ${m.filePath} ${m.description}`.toLowerCase().includes(query);
      }
      return true;
    });
  }, [layer, q]);

  return (
    <div className="container" style={{ paddingBottom: 56 }}>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">50-Module Architecture Tracker</h1>
          <p className="page-subtitle">
            Every EMBASSI feature decomposed into 50 discrete, inspectable, copy-ready modules.
          </p>
        </div>
        <Link href="/docs" className="btn btn-primary btn-sm">
          Open PRD & Deploy Docs
        </Link>
      </div>

      <div className="kpi-row">
        <div className="kpi-card">
          <div className="kpi-label">Total Modules</div>
          <div className="kpi-value">{EMBASSI_MODULES.length}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Status: Built</div>
          <div className="kpi-value" style={{ color: "var(--accent-primary)" }}>
            {EMBASSI_MODULES.filter((m) => m.status === "Built").length}
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Architecture Layers</div>
          <div className="kpi-value">{layers.length - 1}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Photo Cap / Video</div>
          <div className="kpi-value">20 / YT</div>
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 20, alignItems: "center" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 220 }}>
          <Search
            size={15}
            color="var(--text-muted)"
            style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}
          />
          <input
            className="input"
            style={{ paddingLeft: 36 }}
            placeholder="Search modules by ID (e.g. M15), name, or file path…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <select
          className="select"
          style={{ width: "auto", minWidth: 240 }}
          value={layer}
          onChange={(e) => setLayer(e.target.value)}
        >
          {layers.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Module</th>
              <th>Layer</th>
              <th>Source File</th>
              <th>Status</th>
              <th>Open</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((m) => (
              <tr key={m.id}>
                <td className="tabular" style={{ fontWeight: 700, color: "var(--accent-primary)" }}>{m.id}</td>
                <td>
                  <strong style={{ display: "block" }}>{m.title}</strong>
                  <span style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{m.description}</span>
                </td>
                <td style={{ fontSize: 12.5, color: "var(--text-secondary)", whiteSpace: "nowrap" }}>{m.layer}</td>
                <td>
                  <code style={{ fontSize: 12, background: "var(--bg-subtle)", padding: "2px 6px", borderRadius: 4 }}>
                    {m.filePath}
                  </code>
                </td>
                <td>
                  <span className="status-pill pill-success" style={{ display: "inline-flex", gap: 4 }}>
                    <Check size={12} /> {m.status}
                  </span>
                </td>
                <td>
                  <Link href={m.route} className="btn btn-outline btn-sm">
                    View <ArrowUpRight size={13} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
