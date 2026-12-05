"use client";

import { useState } from "react";
import Link from "next/link";

/**
 * About Component
 *
 * Professional executive About Me section:
 * - Structured with placeholders for personal details:
 *   [YOUR NAME], [YOUR PROFESSIONAL TITLE], [YOUR SHORT BIO], [YOUR LOCATION], [YOUR CAREER GOAL]
 * - Uses real photo if available at /images/profile.jpg with monogram fallback
 * - Clean 3-pillar architectural philosophy cards
 * - Deep royal dark styling (#09090B, #18181B, #D4AF37)
 */
export default function About() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" className="py-28 px-6 sm:px-8 border-t border-white/5 relative overflow-hidden">
      {/* Subtle background ambient light */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181B] border border-[#D4AF37]/30 text-xs font-mono text-[#D4AF37] mb-3">
            <span>01 // PROFILE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
            About Me<span className="text-[#D4AF37]">.</span>
          </h2>
          <p className="text-[#94A3B8] text-base sm:text-lg max-w-xl mt-3 leading-relaxed">
            Bridging refined visual aesthetics with modern, robust software architecture.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Portrait & Quick Attributes */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative rounded-3xl bg-[#18181B] border border-[#D4AF37]/20 p-6 sm:p-8 shadow-2xl overflow-hidden group">
              {/* Corner accent glow */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />

              {/* Photo Frame / Monogram */}
              <div className="w-32 h-32 mx-auto mb-6 rounded-2xl p-1 bg-gradient-to-tr from-[#D4AF37] via-[#F8FAFC]/30 to-[#D4AF37] shadow-xl">
                <div className="w-full h-full rounded-2xl bg-[#09090B] flex items-center justify-center overflow-hidden">
                  {!imgFailed ? (
                    <img
                      src="/images/profile.jpg"
                      alt="Ritesh Nayak"
                      onError={() => setImgFailed(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <span className="text-2xl font-bold text-[#D4AF37] tracking-wider">
                      RN
                    </span>
                  )}
                </div>
              </div>

              {/* Quick Profile Summary */}
              <div className="text-center">
                <h3 className="text-xl font-bold text-[#F8FAFC]">
                  Ritesh Nayak
                </h3>
                <p className="text-sm text-[#D4AF37] font-medium mt-0.5">
                  Cloud Developer,Data Analyst &amp; AI Systems Engineer
                </p>
              </div>

              {/* Metadata Badges */}
              <div className="mt-6 pt-6 border-t border-white/5 space-y-3 text-xs text-[#94A3B8]">
                <div className="flex items-center justify-between">
                  <span className="text-[#94A3B8]/70">Location</span>
                  <span className="text-[#F8FAFC] font-medium">Bengaluru, India</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#94A3B8]/70">Primary Discipline</span>
                  <span className="text-[#D4AF37] font-medium">Software Development</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#94A3B8]/70">Status</span>
                  <span className="text-emerald-400 font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Open to Opportunities
                  </span>
                </div>
              </div>
            </div>

            {/* Career Objective Highlight Card */}
            <div className="p-6 rounded-2xl bg-[#18181B] border border-white/5">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#D4AF37] font-semibold block mb-2">
                Career Goal
              </span>
              <p className="text-sm text-[#F8FAFC] leading-relaxed">
                &ldquo;To architect resilient full-stack systems and high-impact AI solutions that push modern web engineering forward.&rdquo;
              </p>
            </div>
          </div>

          {/* Right Column: Bio & Core Pillars */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Short Bio */}
            <div className="space-y-4 text-base sm:text-lg text-[#94A3B8] leading-relaxed">
              <p>
                Hello, I am <span className="text-[#F8FAFC] font-semibold">Ritesh Nayak</span>, a{" "}
                <span className="text-[#D4AF37] font-medium">Cloud Developer,Data Analyst &amp; AI Systems Engineer</span> based in{" "}
                <span className="text-[#F8FAFC]">Bengaluru, India</span>.
              </p>
              <p className="text-sm sm:text-base text-[#94A3B8]/90">
                Passionate software engineer building scalable web architectures, modern reactive interfaces, and intelligent systems. Dedicated to clean code, performance optimization, and elegant user experiences.
              </p>
              <p className="text-sm sm:text-base text-[#94A3B8]/80">
                My approach to software engineering pairs rigorous technical discipline with an eye for refined visual aesthetics. I believe modern web applications should not only run fast and scale efficiently, but also deliver an intuitive, cinematic user experience.
              </p>
            </div>

            {/* Core Architectural Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {/* Pillar 1 */}
              <div className="p-5 rounded-2xl bg-[#18181B] border border-white/5 hover:border-[#D4AF37]/30 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-[#09090B] border border-[#D4AF37]/30 flex items-center justify-center text-xs font-bold text-[#D4AF37] mb-3">
                  01
                </div>
                <h4 className="text-sm font-bold text-[#F8FAFC] mb-1">
                  Clean Architecture
                </h4>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Modular, maintainable codebases structured for longevity and scalability.
                </p>
              </div>

              {/* Pillar 2 */}
              <div className="p-5 rounded-2xl bg-[#18181B] border border-white/5 hover:border-[#D4AF37]/30 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-[#09090B] border border-[#D4AF37]/30 flex items-center justify-center text-xs font-bold text-[#D4AF37] mb-3">
                  02
                </div>
                <h4 className="text-sm font-bold text-[#F8FAFC] mb-1">
                  Modern Aesthetics
                </h4>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Tailored design systems, sleek dark modes, and subtle micro-interactions.
                </p>
              </div>

              {/* Pillar 3 */}
              <div className="p-5 rounded-2xl bg-[#18181B] border border-white/5 hover:border-[#D4AF37]/30 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-[#09090B] border border-[#D4AF37]/30 flex items-center justify-center text-xs font-bold text-[#D4AF37] mb-3">
                  03
                </div>
                <h4 className="text-sm font-bold text-[#F8FAFC] mb-1">
                  Rapid Execution
                </h4>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Transforming ideas into high-performance web products with modern tooling.
                </p>
              </div>
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href="#skills"
                className="px-6 py-3 rounded-xl bg-[#D4AF37] text-[#09090B] font-semibold text-xs uppercase tracking-wider hover:bg-[#E5C365] transition-all"
              >
                View Technical Skills
              </Link>
              <Link
                href="#contact"
                className="px-6 py-3 rounded-xl bg-[#18181B] text-[#F8FAFC] font-semibold text-xs uppercase tracking-wider border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
