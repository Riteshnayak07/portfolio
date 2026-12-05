"use client";

import { useState } from "react";
import Link from "next/link";

/**
 * ProfileHologram Component
 *
 * Configured for real profile photo support:
 * - Attempts to load /images/profile.jpg from public/images/profile.jpg
 * - Graceful royal monogram fallback if photo is not yet provided
 * - Zero fake face generation (complies strictly with rules)
 * - Gold holographic pulse ring and glassmorphic detail layout
 */
export default function ProfileHologram({
  visible = false,
  photoUrl = "/images/profile.jpg",
  name = "[YOUR NAME]",
  title = "[YOUR PROFESSIONAL TITLE]",
  specialization = "[YOUR SPECIALIZATION]",
  onDetailClick,
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`absolute top-16 right-6 z-30 max-w-[280px] w-full transition-all duration-300 pointer-events-auto ${
        visible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-3 scale-95 pointer-events-none"
      }`}
    >
      <div className="relative p-4 rounded-2xl bg-[#09090B]/90 backdrop-blur-xl border border-[#D4AF37]/35 shadow-2xl shadow-black/80">
        {/* Holographic corner ambient light */}
        <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#D4AF37]/15 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-start gap-3.5">
          {/* Circular Hologram Photo Frame */}
          <div className="relative shrink-0">
            <div className="w-12 h-12 rounded-full p-[2px] bg-gradient-to-tr from-[#D4AF37] via-[#F8FAFC] to-[#D4AF37] shadow-lg shadow-[#D4AF37]/20">
              <div className="w-full h-full rounded-full bg-[#18181B] flex items-center justify-center overflow-hidden">
                {!imgFailed ? (
                  <img
                    src={photoUrl}
                    alt={name}
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover rounded-full"
                  />
                ) : (
                  // Royal Monogram Fallback (No fake face)
                  <div className="flex flex-col items-center justify-center text-center">
                    <span className="text-xs font-bold text-[#D4AF37] tracking-wider">
                      RN
                    </span>
                  </div>
                )}
              </div>
            </div>
            {/* Holographic pulse ring */}
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#D4AF37] border-2 border-[#09090B] animate-ping opacity-75" />
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#D4AF37] border-2 border-[#09090B]" />
          </div>

          {/* User Details */}
          <div className="flex flex-col min-w-0 flex-1">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37] font-semibold mb-0.5">
              Profile Hologram
            </span>
            <h4 className="text-sm font-bold text-[#F8FAFC] truncate">
              {name}
            </h4>
            <p className="text-xs font-medium text-[#D4AF37] truncate mt-0.5">
              {title}
            </p>
            <p className="text-[11px] text-[#94A3B8] truncate mt-0.5">
              {specialization}
            </p>
          </div>
        </div>

        {/* Action Link */}
        <div className="mt-3.5 pt-2.5 border-t border-white/5 flex items-center justify-between">
          <Link
            href="#about"
            onClick={onDetailClick}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] hover:text-[#E5C365] transition-colors"
          >
            <span>View Full Profile</span>
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
          <span className="text-[10px] text-[#94A3B8]/60 font-mono">
            Interactive
          </span>
        </div>
      </div>
    </div>
  );
}
