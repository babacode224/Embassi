"use client";

// M40 — Authentication Modal, Phone OTP Flow & Instant Demo Role Switcher

import React, { useState } from "react";
import { ShieldCheck, Building2, UserCheck, LogOut } from "lucide-react";
import { Modal } from "@/components/ui/Primitives";
import { useEmbassi, type DemoRole } from "@/lib/store";

export function AuthModal() {
  const { authModalOpen, setAuthModalOpen, activeRole, isSignedIn, setDemoAccount, signOut, showToast } =
    useEmbassi();
  const [phone, setPhone] = useState("+234803");
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");

  const roles: { role: DemoRole; title: string; desc: string; icon: React.ReactNode }[] = [
    {
      role: "AGENT",
      title: "Verified Agent — Tunde Alabi",
      desc: "Manage listings, view leads, edit galleries & publish properties.",
      icon: <Building2 size={18} />,
    },
    {
      role: "BUYER",
      title: "Buyer / Owner — Ngozi Eze",
      desc: "Browse, save, compare properties, send inquiries & list personal property.",
      icon: <UserCheck size={18} />,
    },
    {
      role: "ADMIN",
      title: "Admin Moderator — Sadiq Bello",
      desc: "Review pending listings, verify KYC badges, triage reports & audit logs.",
      icon: <ShieldCheck size={18} />,
    },
  ];

  function handleOtpSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!otpSent) {
      setOtpSent(true);
      showToast("Demo OTP sent! Enter 123456 to verify.", { tone: "default" });
      return;
    }
    if (otpCode === "123456") {
      setDemoAccount("BUYER");
      setOtpSent(false);
      setOtpCode("");
    } else {
      showToast("Invalid demo OTP. Use 123456.", { tone: "error" });
    }
  }

  return (
    <Modal
      open={authModalOpen}
      onClose={() => setAuthModalOpen(false)}
      title="EMBASSI Account & Demo Roles"
      subtitle="Switch roles instantly to test Buyer, Seller/Agent, and Admin Moderation flows."
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {roles.map((r) => {
          const isCurrent = isSignedIn && activeRole === r.role;
          return (
            <button
              key={r.role}
              type="button"
              onClick={() => setDemoAccount(r.role)}
              className={`choice-card ${isCurrent ? "selected" : ""}`}
              style={{ display: "flex", alignItems: "flex-start", gap: 12 }}
            >
              <span style={{ marginTop: 2, color: "var(--accent-primary)" }}>{r.icon}</span>
              <span style={{ flex: 1 }}>
                <span style={{ display: "block", fontSize: 14, fontWeight: 600 }}>
                  {r.title} {isCurrent && "· Active"}
                </span>
                <span style={{ display: "block", fontSize: 12.5, color: "var(--text-secondary)", marginTop: 2 }}>
                  {r.desc}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <hr className="divider" />

      <form onSubmit={handleOtpSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div className="field-group">
          <label className="field-label" htmlFor="otp-phone">
            Quick Phone OTP Verification (Demo: code 123456)
          </label>
          <input
            id="otp-phone"
            className="input"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+2348035550100"
          />
        </div>
        {otpSent && (
          <div className="field-group">
            <label className="field-label" htmlFor="otp-code">
              6-Digit Code
            </label>
            <input
              id="otp-code"
              className="input tabular"
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value)}
              placeholder="123456"
              maxLength={6}
            />
          </div>
        )}
        <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
          <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
            {otpSent ? "Verify OTP & Sign In" : "Send Verification OTP"}
          </button>
          {isSignedIn && (
            <button type="button" className="btn btn-outline" onClick={signOut}>
              <LogOut size={15} /> Sign Out
            </button>
          )}
        </div>
      </form>
    </Modal>
  );
}
