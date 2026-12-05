"use client";

import { skillCategories } from "@/data/skills";

/**
 * Skills Component
 *
 * Professional Technical Skills Section:
 * - Categorized by engineering discipline (Frontend, Backend, Database, Languages, Tools, AI/ML)
 * - Clean badges with gold indicator dots
 * - Strictly NO fake progress bars or percentages
 * - Dynamic data loaded from src/data/skills.js
 */
export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 sm:px-8 border-t border-white/5 relative overflow-hidden">
      {/* Subtle ambient gold radial background */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181B] border border-[#D4AF37]/30 text-xs font-mono text-[#D4AF37] mb-3">
            <span>03 // EXPERTISE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
            Skills & Capabilities<span className="text-[#D4AF37]">.</span>
          </h2>
          <p className="text-[#94A3B8] text-base sm:text-lg max-w-xl mt-3 leading-relaxed">
            Technologies, libraries, and frameworks utilized to build robust digital solutions.
          </p>
        </div>

        {/* Categories Grid (6 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => (
            <div
              key={cat.id}
              className="p-6 sm:p-8 rounded-3xl bg-[#18181B] border border-white/5 hover:border-[#D4AF37]/35 shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#09090B] border border-[#D4AF37]/30 flex items-center justify-center text-xs font-mono font-bold text-[#D4AF37]">
                    0{idx + 1}
                  </span>
                  <span className="text-[11px] font-mono text-[#94A3B8]/60 uppercase tracking-wider">
                    {cat.skills.length} Technologies
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#F8FAFC] mb-2 group-hover:text-[#D4AF37] transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed mb-6">
                  {cat.description}
                </p>

                {/* Skills Pills */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#09090B] border border-white/10 hover:border-[#D4AF37]/40 text-xs font-medium text-[#F8FAFC] transition-all"
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          skill.highlight
                            ? "bg-[#D4AF37]"
                            : "bg-[#94A3B8]/40"
                        }`}
                      />
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-[#94A3B8]/50 font-mono">
                <span>Verified Core</span>
                <span className="text-[#D4AF37]/80">Active</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
