"use client";

const educationEntries = [
  {
    id: 1,
    degree: "Master of Computer Applications (MCA)",
    institution: "Presidency University, Bengaluru",
    year: "2025 – 2027",
    description:
      "Advanced postgraduate program deepening expertise in software engineering, distributed systems, cloud architecture, and applied machine learning. Focused on building scalable enterprise-grade applications and AI-driven solutions.",
    coursework: ["Advanced Algorithms", "Machine Learning", "Cloud Computing", "Distributed Systems", "Software Architecture"],
  },
  {
    id: 2,
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Presidency University, Bengaluru",
    year: "2022 – 2025",
    description:
      "Undergraduate foundation in computer science covering full-stack web development, object-oriented programming, relational databases, and modern software engineering practices. Completed with strong academic performance and hands-on project work.",
    coursework: ["Data Structures & Algorithms", "Full-Stack Development", "Database Management Systems", "Object-Oriented Programming", "Computer Networks"],
  },
];

export default function Education() {
  return (
    <section id="education" className="py-28 px-6 sm:px-8 border-t border-white/5 relative overflow-hidden">
      {/* Subtle ambient light */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181B] border border-[#D4AF37]/30 text-xs font-mono text-[#D4AF37] mb-3">
            <span>02 // EDUCATION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
            Education<span className="text-[#D4AF37]">.</span>
          </h2>
          <p className="text-[#94A3B8] text-base sm:text-lg max-w-xl mt-3 leading-relaxed">
            Academic background, core engineering foundations, and technical disciplines.
          </p>
        </div>

        {/* Timeline Entries Container */}
        <div className="relative border-l border-white/10 ml-3 sm:ml-6 space-y-12 pl-6 sm:pl-10">
          {educationEntries.map((item, index) => (
            <div key={item.id} className="relative group">
              {/* Timeline Connector Dot */}
              <span className="absolute -left-[31px] sm:-left-[47px] top-6 w-3.5 h-3.5 rounded-full bg-[#09090B] border-2 border-[#D4AF37] group-hover:scale-125 group-hover:bg-[#D4AF37] transition-all duration-300" />

              {/* Education Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#18181B] border border-white/5 group-hover:border-[#D4AF37]/30 shadow-2xl transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <span className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest font-semibold block mb-1">
                      {item.institution}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                      {item.degree}
                    </h3>
                  </div>

                  {/* Year Pill */}
                  <span className="self-start sm:self-auto px-3 py-1 rounded-full text-xs font-mono font-medium text-[#F8FAFC] bg-[#09090B] border border-white/10">
                    {item.year}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Key Coursework / Subjects */}
                <div className="pt-4 border-t border-white/5 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-[#94A3B8]/60 mr-1">Focus Areas:</span>
                  {item.coursework.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg text-xs font-medium text-[#94A3B8] bg-[#09090B] border border-white/5 group-hover:border-[#D4AF37]/20 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
