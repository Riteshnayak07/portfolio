"use client";

import { useState } from "react";
import { projectsData } from "@/data/projects";

function ProjectCard({ project }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="p-6 sm:p-10 rounded-3xl bg-[#18181B] border border-white/5 hover:border-[#D4AF37]/35 shadow-2xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group">
      {/* Left Column: Project Details */}
      <div className="lg:col-span-7 flex flex-col justify-between">
        <div>
          {/* Project Number Header */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono font-bold text-[#D4AF37] tracking-widest uppercase px-3 py-1 rounded-full bg-[#09090B] border border-[#D4AF37]/30">
              Project {project.id}
            </span>
            <span className="w-8 h-[1px] bg-white/10" />
          </div>

          {/* Title & Description */}
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F8FAFC] tracking-tight mb-4 group-hover:text-[#D4AF37] transition-colors">
            {project.title}
          </h3>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Key Architectural Features */}
          <div className="mb-6 space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#94A3B8]/70 block mb-2">
              Key Highlights
            </span>
            {project.features.map((feature, i) => (
              <div key={i} className="flex items-start gap-2.5 text-xs text-[#94A3B8]">
                <svg
                  className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {/* Technology Badges */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.technologies.map((tech, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-lg text-xs font-medium text-[#F8FAFC] bg-[#09090B] border border-white/10 group-hover:border-[#D4AF37]/20 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/5">
          {/* GitHub Repository */}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#09090B] text-[#F8FAFC] border border-white/15 hover:border-[#D4AF37] hover:text-[#D4AF37] text-xs font-semibold uppercase tracking-wider transition-all"
            >
              {/* GitHub SVG */}
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
              <span>GitHub</span>
            </a>
          )}

          {/* Live Demo Link */}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D4AF37] text-[#09090B] hover:bg-[#E5C365] text-xs font-semibold uppercase tracking-wider transition-all"
            >
              <span>Live Demo</span>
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
            <span className="text-xs font-mono text-[#94A3B8]/50 italic">
              Demo deployment in progress
            </span>
          )}
        </div>
      </div>

      {/* Right Column: Project Frame / Graphic Preview */}
      <div className="lg:col-span-5 w-full">
        <div className="relative rounded-2xl bg-[#09090B] border border-white/10 p-4 shadow-inner overflow-hidden">
          {/* Window Header Bar */}
          <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
            </div>
            <span className="text-[10px] font-mono text-[#94A3B8]/60">
              project_{project.id}.view
            </span>
          </div>

          {/* Graphic / Image Surface */}
          <div className="aspect-[4/3] rounded-xl bg-[#141417] border border-white/5 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden group-hover:border-[#D4AF37]/30 transition-colors">
            {!imgError ? (
              <img
                src={project.image}
                alt={project.title}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover rounded-lg"
              />
            ) : (
              // Clean wireframe fallback preview
              <div className="flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-xl bg-[#09090B] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] mb-3">
                  <span className="text-sm font-mono font-bold">{project.id}</span>
                </div>
                <h4 className="text-xs font-bold text-[#F8FAFC] tracking-wider uppercase mb-1">
                  Interactive Preview
                </h4>
                <p className="text-[11px] text-[#94A3B8] max-w-xs leading-relaxed">
                  {project.technologies.slice(0, 3).join(" • ")}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 sm:px-8 border-t border-white/5 relative overflow-hidden">
      {/* Subtle ambient light */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181B] border border-[#D4AF37]/30 text-xs font-mono text-[#D4AF37] mb-3">
            <span>04 // PORTFOLIO</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
            Featured Projects<span className="text-[#D4AF37]">.</span>
          </h2>
          <p className="text-[#94A3B8] text-base sm:text-lg max-w-xl mt-3 leading-relaxed">
            A curated selection of modern digital platforms and software applications.
          </p>
        </div>

        {/* Projects List */}
        <div className="space-y-10">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
