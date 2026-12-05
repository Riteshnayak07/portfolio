"use client";

import { useState } from "react";

export default function Resume() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  return (
    <section id="resume" className="py-28 px-6 sm:px-8 border-t border-white/5 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181B] border border-[#D4AF37]/30 text-xs font-mono text-[#D4AF37] mb-3">
              <span>08 // CURRICULUM VITAE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
              Resume &amp; Credentials<span className="text-[#D4AF37]">.</span>
            </h2>
            <p className="text-[#94A3B8] text-base sm:text-lg max-w-xl mt-3 leading-relaxed">
              Detailed breakdown of engineering background, verified coursework, technical stack, and software projects.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/resume/resume.pdf"
              download="Ritesh_Nayak_Resume.pdf"
              className="px-6 py-3 rounded-full bg-[#D4AF37] text-[#09090B] font-bold text-xs uppercase tracking-widest hover:bg-[#b89528] active:scale-95 transition-all shadow-lg shadow-[#D4AF37]/15 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={() => setIsPreviewOpen(true)}
              className="px-6 py-3 rounded-full bg-[#18181B] hover:bg-[#27272A] border border-[#D4AF37]/40 text-[#F8FAFC] font-semibold text-xs uppercase tracking-widest hover:border-[#D4AF37] transition-all flex items-center gap-2"
            >
              <svg className="w-4 h-4 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
              <span>Preview Document</span>
            </button>
          </div>
        </div>

        {/* Embedded Resume Showcase Card */}
        <div className="rounded-3xl bg-[#18181B] border border-white/5 shadow-2xl p-6 sm:p-10 relative overflow-hidden">
          {/* Subtle Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-60" />

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-8 mb-8 border-b border-white/5 text-xs font-mono">
            <div>
              <span className="text-[#94A3B8]/60 uppercase block mb-1">Target Position</span>
              <span className="text-[#F8FAFC] font-medium">Cloud Engineer and Data Analyst</span>
            </div>
            <div>
              <span className="text-[#94A3B8]/60 uppercase block mb-1">Academic Status</span>
              <span className="text-[#F8FAFC] font-medium">MCA Student (2025–2027)</span>
            </div>

            <div>

            </div>
          </div>

          {/* Structured Curriculum Vitae Preview Content */}
          <div className="space-y-10">
            {/* Header / Identity */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold text-[#F8FAFC]">
                  Ritesh Nayak
                </h3>
                <p className="text-sm text-[#D4AF37] font-mono mt-0.5">
                  Cloud Engineer,Data Analyst &amp; AI Systems Developer
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#94A3B8]">
                <span>Bengaluru, India</span>
                <span>•</span>
                <span>nayakritesh2004@gmail.com</span>
                <span>•</span>
                <span className="text-[#D4AF37]">Open to Relocation</span>
              </div>
            </div>

            {/* Executive Profile */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-semibold mb-2">
                Executive Profile
              </h4>
              <p className="text-sm text-[#94A3B8] leading-relaxed max-w-4xl">
                Master of computer applications student with rigorous technical focus on reactive user interfaces, high-throughput backend services, and generative AI workflow integration. Dedicated to building robust software systems characterized by clean codebases, low latency, and uncompromising aesthetic polish.
              </p>
            </div>

            {/* Education Highlight */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-semibold mb-3">
                Education
              </h4>
              <div className="space-y-3">
                <div className="bg-[#09090B] border border-white/5 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-[#F8FAFC]">
                      Master of Computer Applications (MCA)
                    </div>
                    <div className="text-xs text-[#94A3B8] mt-0.5">
                      Presidency University, Bengaluru
                    </div>
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#18181B] border border-[#D4AF37]/30 text-[#D4AF37] self-start sm:self-auto">
                    2025 – 2027
                  </span>
                </div>
                <div className="bg-[#09090B] border border-white/5 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-[#F8FAFC]">
                      Bachelor of Computer Applications (BCA)
                    </div>
                    <div className="text-xs text-[#94A3B8] mt-0.5">
                      Presidency University, Bengaluru
                    </div>
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#18181B] border border-[#D4AF37]/30 text-[#D4AF37] self-start sm:self-auto">
                    2022 – 2025
                  </span>
                </div>
              </div>
            </div>

            {/* Technical Tooling Matrix */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-semibold mb-3">
                Technical Stack &amp; Tooling
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#09090B] border border-white/5 rounded-2xl p-4">
                  <span className="font-mono text-[#D4AF37] uppercase block mb-1.5 font-semibold">
                    Languages &amp; Core
                  </span>
                  <p className="text-[#94A3B8] leading-relaxed">
                    JavaScript (ES6+), TypeScript, Python 3, C++, SQL, HTML5, Modern CSS3
                  </p>
                </div>
                <div className="bg-[#09090B] border border-white/5 rounded-2xl p-4">
                  <span className="font-mono text-[#D4AF37] uppercase block mb-1.5 font-semibold">
                    Frameworks &amp; 3D
                  </span>
                  <p className="text-[#94A3B8] leading-relaxed">
                    React 19, Next.js 16 (App Router), Node.js, Express, Three.js, React Three Fiber, Tailwind CSS
                  </p>
                </div>
                <div className="bg-[#09090B] border border-white/5 rounded-2xl p-4">
                  <span className="font-mono text-[#D4AF37] uppercase block mb-1.5 font-semibold">
                    Data &amp; Cloud
                  </span>
                  <p className="text-[#94A3B8] leading-relaxed">
                    PostgreSQL, MongoDB, Supabase, Redis, Google Cloud Platform (GCP), Vercel
                  </p>
                </div>
                <div className="bg-[#09090B] border border-white/5 rounded-2xl p-4">
                  <span className="font-mono text-[#D4AF37] uppercase block mb-1.5 font-semibold">
                    Architecture &amp; Tools
                  </span>
                  <p className="text-[#94A3B8] leading-relaxed">
                    Git, GitHub Actions CI/CD, Docker, RESTful APIs, WebSockets, Three.js Shaders
                  </p>
                </div>
              </div>
            </div>

            {/* Featured Projects Highlight */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-semibold mb-3">
                Featured Engineering Work
              </h4>
              <div className="space-y-3">
                <div className="bg-[#09090B] border border-white/5 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <span className="text-sm font-bold text-[#F8FAFC]">
                      AI Multi-Agent Research Assistant
                    </span>
                    <p className="text-xs text-[#94A3B8] mt-1">
                      Full-stack autonomous research orchestrator using Next.js, LangChain, and vector embeddings for distributed query synthesis.
                    </p>
                  </div>
                  <span className="text-xs font-mono text-[#D4AF37] shrink-0">Next.js • LangChain • Vector DB</span>
                </div>

                <div className="bg-[#09090B] border border-white/5 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <span className="text-sm font-bold text-[#F8FAFC]">
                      Royal 3D Interactive Portfolio
                    </span>
                    <p className="text-xs text-[#94A3B8] mt-1">
                      Cinematic royal workspace built with React Three Fiber, custom geometric primitives, mouse parallax, and responsive UX.
                    </p>
                  </div>
                  <span className="text-xs font-mono text-[#D4AF37] shrink-0">Three.js • R3F • Tailwind CSS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* In-Browser Document Preview Modal */}
      {isPreviewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={() => setIsPreviewOpen(false)}
        >
          <div
            className="w-full max-w-4xl max-h-[85vh] bg-[#09090B] border border-[#D4AF37]/40 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#18181B]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />
                <span className="text-sm font-mono font-semibold text-[#F8FAFC]">
                  Curriculum Vitae — Document Preview
                </span>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="/resume/resume.pdf"
                  download="Ritesh_Nayak_Resume.pdf"
                  className="px-3 py-1.5 rounded-lg bg-[#D4AF37] text-[#09090B] text-xs font-bold font-mono uppercase tracking-wider hover:bg-[#b89528] transition-colors"
                >
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setIsPreviewOpen(false)}
                  className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5 transition-colors"
                  aria-label="Close modal"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Scrollable PDF View or Document Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm">
              <div className="p-6 rounded-2xl bg-[#18181B] border border-white/5">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold text-[#F8FAFC]">Ritesh Nayak</h2>
                    <p className="text-xs font-mono text-[#D4AF37] mt-0.5">Software Development Engineer</p>
                  </div>
                  <span className="text-xs font-mono text-[#94A3B8]">Bengaluru, India</span>
                </div>
                <div className="mt-4 pt-4 border-t border-white/5 text-xs text-[#94A3B8] flex flex-wrap gap-4 font-mono">
                  <span>Email: nayakritesh2004@gmail.com</span>
                  <span>LinkedIn: linkedin.com/in/ritesh-nayak</span>
                  <span>GitHub: github.com/riteshnayak</span>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#18181B] border border-white/5 space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-semibold">
                  1. Education
                </h3>
                <p className="text-sm font-semibold text-[#F8FAFC]">
                  MCA — Presidency University, Bengaluru (2025 – 2027)
                </p>
                <p className="text-sm font-semibold text-[#F8FAFC]">
                  BCA — Presidency University, Bengaluru (2022 – 2025)
                </p>
                <p className="text-xs text-[#94A3B8]">
                  Relevant Coursework: Data Structures &amp; Algorithms, Object-Oriented Programming, Database Management Systems, Computer Networks, Machine Learning, Software Architecture.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#18181B] border border-white/5 space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-semibold">
                  2. Core Technical Skills
                </h3>
                <ul className="list-disc list-inside space-y-1 text-xs text-[#94A3B8]">
                  <li><strong className="text-[#F8FAFC]">Frontend:</strong> React, Next.js (App Router), Three.js, React Three Fiber, Tailwind CSS, HTML5/CSS3.</li>
                  <li><strong className="text-[#F8FAFC]">Backend:</strong> Node.js, Express, REST APIs, Microservices, Python.</li>
                  <li><strong className="text-[#F8FAFC]">Databases:</strong> PostgreSQL, MongoDB, Redis, Supabase.</li>
                  <li><strong className="text-[#F8FAFC]">DevOps &amp; Cloud:</strong> Git, Docker, GitHub Actions, Vercel, Google Cloud Platform.</li>
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-[#18181B] border border-white/5 space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-semibold">
                  3. Key Projects
                </h3>
                <div className="space-y-2 text-xs text-[#94A3B8]">
                  <p><strong className="text-[#F8FAFC]">AI Multi-Agent Research Assistant:</strong> Coordinated autonomous agents for real-time document search, summarization, and interactive citation generation.</p>
                  <p><strong className="text-[#F8FAFC]">Royal 3D Workspace Portfolio:</strong> Interactive WebGL-powered portfolio featuring real-time lighting, procedural meshes, mouse parallax, and responsive UI.</p>
                  <p><strong className="text-[#F8FAFC]">Real-Time Collaborative Workspace:</strong> Multi-user shared canvas and document editing with WebSocket synchronization and presence awareness.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
