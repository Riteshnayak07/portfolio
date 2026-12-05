"use client";

import { certificationsData } from "@/data/certifications";

/**
 * Certifications Component
 *
 * Professional Credentials & Certifications Section:
 * - Dynamic data loaded from src/data/certifications.js
 * - Issuing organization, date/year, and credential verification links
 * - Minimal, elegant dark royal card grid with gold accents
 */
export default function Certifications() {
  return (
    <section id="certifications" className="py-28 px-6 sm:px-8 border-t border-white/5 relative overflow-hidden">
      {/* Ambient background light */}
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181B] border border-[#D4AF37]/30 text-xs font-mono text-[#D4AF37] mb-3">
            <span>05 // VERIFICATION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
            Certifications<span className="text-[#D4AF37]">.</span>
          </h2>
          <p className="text-[#94A3B8] text-base sm:text-lg max-w-xl mt-3 leading-relaxed">
            Industry credentials, professional accreditations, and specialized verifications.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsData.map((item) => (
            <div
              key={item.id}
              className="p-6 sm:p-8 rounded-3xl bg-[#18181B] border border-white/5 hover:border-[#D4AF37]/35 shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Card Top: Icon & Year */}
                <div className="flex items-center justify-between mb-6">
                  {/* Gold Shield / Certificate Icon */}
                  <div className="w-10 h-10 rounded-xl bg-[#09090B] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 transition-transform">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.75}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </div>

                  <span className="px-3 py-1 rounded-full text-xs font-mono font-medium text-[#F8FAFC] bg-[#09090B] border border-white/10">
                    {item.year}
                  </span>
                </div>

                {/* Organization & Title */}
                <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-semibold block mb-2">
                  {item.organization}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC] mb-3 group-hover:text-[#D4AF37] transition-colors leading-snug">
                  {item.name}
                </h3>

                {/* Credential ID */}
                <p className="text-xs font-mono text-[#94A3B8]/60 mb-6">
                  ID: {item.credentialId}
                </p>

                {/* Skills Badges */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {item.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-medium text-[#94A3B8] bg-[#09090B] border border-white/5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer: Verify Link */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                {item.verifyUrl ? (
                  <a
                    href={item.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] hover:text-[#E5C365] transition-colors"
                  >
                    <span>Verify Credential</span>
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
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                ) : (
                  <span className="text-xs text-[#94A3B8]/50 italic">
                    Verified Offline
                  </span>
                )}
                <span className="text-[10px] font-mono text-emerald-400/80 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Verified
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
