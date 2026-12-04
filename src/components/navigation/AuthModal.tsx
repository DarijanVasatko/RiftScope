"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { X, Shield, Sparkles } from "lucide-react";

export default function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, loginWithProvider } = useAuth();
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);

  if (!isAuthModalOpen) return null;

  const handleLogin = async (provider: "riot" | "discord" | "google") => {
    try {
      setLoadingProvider(provider);
      await loginWithProvider(provider);
    } finally {
      setLoadingProvider(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
      <div
        className="relative w-full max-w-md rounded-2xl border border-[#232B36] bg-[#181E26] p-6 shadow-2xl text-[#F0E6D2]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={closeAuthModal}
          className="absolute right-4 top-4 rounded-lg p-1 text-[#A0A8B6] hover:bg-[#232B36] hover:text-[#F0E6D2] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#181E26] to-[#0E1217] border border-[#C4A15B]/50 flex items-center justify-center shadow-[0_0_16px_rgba(196,161,91,0.25)] mb-3">
            <Shield className="w-6 h-6 text-[#C4A15B]" />
          </div>
          <h2 className="text-xl font-extrabold tracking-tight">
            Sign In to Rift<span className="text-[#C4A15B]">Scope</span>
          </h2>
          <p className="text-xs text-[#A0A8B6] mt-1 max-w-xs">
            Unlock real-time match tracking, custom champion builds, and personalized performance insights.
          </p>
        </div>

        {/* OAuth Provider Buttons */}
        <div className="flex flex-col gap-3">
          {/* Riot Games Sign In */}
          <button
            type="button"
            onClick={() => handleLogin("riot")}
            disabled={!!loadingProvider}
            className="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl border border-[#D9364F]/40 bg-[#D9364F]/10 hover:bg-[#D9364F]/20 text-[#F0E6D2] font-semibold text-sm transition-all hover:border-[#D9364F] active:scale-[0.98] cursor-pointer disabled:opacity-50"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#D9364F]" />
            <span>{loadingProvider === "riot" ? "Signing In..." : "Continue with Riot Sign-In"}</span>
          </button>

          {/* Discord */}
          <button
            type="button"
            onClick={() => handleLogin("discord")}
            disabled={!!loadingProvider}
            className="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl border border-[#5865F2]/40 bg-[#5865F2]/10 hover:bg-[#5865F2]/20 text-[#F0E6D2] font-semibold text-sm transition-all hover:border-[#5865F2] active:scale-[0.98] cursor-pointer disabled:opacity-50"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#5865F2]" />
            <span>{loadingProvider === "discord" ? "Signing In..." : "Continue with Discord"}</span>
          </button>

          {/* Google */}
          <button
            type="button"
            onClick={() => handleLogin("google")}
            disabled={!!loadingProvider}
            className="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl border border-[#232B36] bg-[#0E1217] hover:border-[#4B99C2]/60 text-[#F0E6D2] font-semibold text-sm transition-all active:scale-[0.98] cursor-pointer disabled:opacity-50"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#4B99C2]" />
            <span>{loadingProvider === "google" ? "Signing In..." : "Continue with Google"}</span>
          </button>
        </div>

        {/* Footer Note */}
        <div className="mt-6 pt-4 border-t border-[#232B36] flex items-center justify-center gap-1.5 text-[11px] text-[#A0A8B6]">
          <Sparkles className="w-3 h-3 text-[#C4A15B]" />
          <span>RiftScope is not endorsed by or affiliated with Riot Games.</span>
        </div>
      </div>
    </div>
  );
}
