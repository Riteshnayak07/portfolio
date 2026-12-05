"use client";

import { useState } from "react";
import Link from "next/link";

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-6 sm:px-8 overflow-hidden"
    >
      {/* Subtle background radial glow behind the workspace */}
      <div className="absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#D4AF37]/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center z-10">
        {/* Left Column: Hero Typography & CTA */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          {/* Royal Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18181B] border border-[#D4AF37]/30 text-xs font-medium text-[#D4AF37] mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
            <span>Available for Opportunities</span>
          </div>

          {/* Salutation & Name */}
          <p className="text-sm uppercase tracking-[0.25em] text-[#94A3B8] font-medium mb-2">
            Welcome to my portfolio
          </p>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#F8FAFC] leading-[1.1] mb-3">
            Ritesh Nayak
            <span className="text-[#D4AF37]">.</span>
          </h1>

          {/* Professional Title */}
          <h2 className="text-xl sm:text-2xl font-semibold text-[#D4AF37] tracking-wide mb-5">
            Cloud Developer, Data Analyst &amp; AI Systems Engineer
          </h2>

          {/* Tagline / Subtitle */}
          <p className="text-base sm:text-lg text-[#94A3B8] max-w-lg leading-relaxed mb-8">
            Architecting modern digital experiences with scalable web architectures, intelligent AI workflows, and refined craft.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
            <Link
              href="#projects"
              className="w-full sm:w-auto text-center px-6 py-3 rounded-xl bg-[#D4AF37] text-[#09090B] font-semibold text-sm tracking-wider uppercase transition-all duration-200 hover:bg-[#E5C365] hover:shadow-lg hover:shadow-[#D4AF37]/20 active:scale-95"
            >
              View Projects
            </Link>

            <Link
              href="#contact"
              className="w-full sm:w-auto text-center px-6 py-3 rounded-xl bg-[#18181B] text-[#F8FAFC] font-semibold text-sm tracking-wider uppercase border border-[#D4AF37]/30 transition-all duration-200 hover:border-[#D4AF37] hover:bg-[#222226] active:scale-95"
            >
              Contact Me
            </Link>

            <Link
              href="#resume"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-[#94A3B8] hover:text-[#D4AF37] transition-colors"
            >
              <span>Download Resume</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
            </Link>
          </div>

          {/* Quick Metrics / Highlights */}
          <div className="grid grid-cols-3 gap-6 pt-10 mt-10 border-t border-white/5 w-full max-w-md">
            <div>
              <p className="text-xl sm:text-2xl font-bold text-[#F8FAFC]">08+</p>
              <p className="text-xs text-[#94A3B8] tracking-wider uppercase mt-1">
                Sections
              </p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-bold text-[#D4AF37]">Full-Stack</p>
              <p className="text-xs text-[#94A3B8] tracking-wider uppercase mt-1">
                Architecture
              </p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-bold text-[#F8FAFC]">100%</p>
              <p className="text-xs text-[#94A3B8] tracking-wider uppercase mt-1">
                Modern Craft
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Royal Profile Photo Portrait Showcase */}
        <div className="lg:col-span-6 w-full flex items-center justify-center">
          <div className="relative w-full max-w-[460px] group">
            {/* Outer ambient glow behind card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#D4AF37]/30 via-transparent to-[#D4AF37]/20 rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Main Portrait Frame Card */}
            <div className="relative rounded-3xl bg-[#18181B] border border-[#D4AF37]/30 p-3 sm:p-4 shadow-2xl overflow-hidden">
              {/* Top Status Header */}
              <div className="flex items-center justify-between px-3 py-2 text-[11px] font-mono text-[#94A3B8] border-b border-white/5 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="uppercase tracking-wider text-[#D4AF37] font-semibold">
                    Ritesh Nayak
                  </span>
                </div>
                <span className="text-[#94A3B8]/60">Full-Stack Engineer</span>
              </div>

              {/* Image Showcase Container */}
              <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#09090B] border border-white/5">
                {!imgError ? (
                  <img
                    src="/images/profile.jpg"
                    alt="Ritesh Nayak"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-[center_18%] group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[#09090B] text-[#D4AF37]">
                    <span className="w-24 h-24 rounded-full border-2 border-[#D4AF37]/40 flex items-center justify-center text-4xl font-extrabold mb-3">
                      RN
                    </span>
                    <span className="text-sm font-mono uppercase tracking-widest text-[#F8FAFC]">
                      Ritesh Nayak
                    </span>
                  </div>
                )}

                {/* Subtle vignette gradient fade at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-transparent to-transparent pointer-events-none" />

                {/* Floating Bottom Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-[#09090B]/85 backdrop-blur-md border border-[#D4AF37]/30 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span className="text-xs font-semibold text-[#F8FAFC]">
                        Available for Work
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-[#94A3B8] block mt-0.5">
                      Bengaluru, India • Worldwide Remote
                    </span>
                  </div>

                  <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#18181B] border border-[#D4AF37]/40 text-[#D4AF37] font-semibold">
                    Presidency &apos;27
                  </span>
                </div>
              </div>

              {/* Card Footer Micro-bar */}
              <div className="flex items-center justify-between px-3 pt-3 text-[11px] text-[#94A3B8]/60 font-mono">
                <span>Disciplined Engineering</span>
                <span className="text-[#D4AF37]">Verified Identity</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
