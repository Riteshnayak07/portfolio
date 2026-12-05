"use client";

const strengthsList = [
  {
    id: "01",
    title: "Problem Solving",
    subtitle: "Analytical & Algorithmic",
    description:
      "Deconstructing complex, ambiguous challenges into clear, manageable modules and mathematically sound solutions.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
      </svg>
    ),
  },
  {
    id: "02",
    title: "Full-Stack Development",
    subtitle: "End-to-End Architecture",
    description:
      "Bridging the full lifecycle of modern applications—from responsive frontend user interfaces to RESTful backend endpoints and database schemas.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    id: "03",
    title: "AI Integration",
    subtitle: "Applied Intelligence",
    description:
      "Leveraging generative AI APIs, streaming endpoints, and intelligent automation to build modern, context-aware web experiences.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
  },
  {
    id: "04",
    title: "UI/UX Thinking",
    subtitle: "Design Systems & Detail",
    description:
      "Designing with visual hierarchy, razor-sharp typography, accessible contrast, and intentional micro-animations that elevate user delight.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
        />
      </svg>
    ),
  },
  {
    id: "05",
    title: "Learning Ability",
    subtitle: "Fast Technical Agility",
    description:
      "Absorbing emerging libraries, 3D WebGL workflows, and evolving language features rapidly through hands-on deliberate practice.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
      </svg>
    ),
  },
  {
    id: "06",
    title: "Team Collaboration",
    subtitle: "Communication & Git Workflows",
    description:
      "Disciplined Git version control, thorough documentation, clean code reviews, and transparent pair programming communication.",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
  },
];

export default function Strengths() {
  return (
    <section id="strengths" className="py-28 px-6 sm:px-8 border-t border-white/5 relative overflow-hidden">
      {/* Subtle background ambient glow */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181B] border border-[#D4AF37]/30 text-xs font-mono text-[#D4AF37] mb-3">
            <span>06 // COMPETENCIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
            Core Strengths<span className="text-[#D4AF37]">.</span>
          </h2>
          <p className="text-[#94A3B8] text-base sm:text-lg max-w-xl mt-3 leading-relaxed">
            Key professional disciplines and methodologies applied across all software development.
          </p>
        </div>

        {/* Strengths Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {strengthsList.map((item) => (
            <div
              key={item.id}
              className="p-6 sm:p-8 rounded-3xl bg-[#18181B] border border-white/5 hover:border-[#D4AF37]/35 shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                {/* Header: Icon & ID */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#09090B] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-[#09090B] transition-all duration-300">
                    {item.icon}
                  </div>
                  <span className="text-xs font-mono text-[#94A3B8]/60">
                    {item.id}
                  </span>
                </div>

                {/* Subtitle & Title */}
                <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-semibold block mb-1">
                  {item.subtitle}
                </span>
                <h3 className="text-xl font-bold text-[#F8FAFC] mb-3 group-hover:text-[#D4AF37] transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Bottom Subtle Indicator */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-[#94A3B8]/50 font-mono">
                <span>Disciplined Practice</span>
                <span className="text-[#D4AF37]/80">Verified</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
