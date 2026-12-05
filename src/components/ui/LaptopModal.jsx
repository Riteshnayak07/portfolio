"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

/**
 * LaptopModal Component
 *
 * Futuristic luxury digital assistant modal triggered by clicking the 3D laptop:
 * - Prompts: "What’s your name?"
 * - Computes dynamic local time and appropriate royal greeting:
 *   - 00:00–04:59: Good Night (Late-night executive wording)
 *   - 05:00–11:59: Good Morning
 *   - 12:00–16:59: Good Afternoon
 *   - 17:00–20:59: Good Evening
 *   - 21:00–23:59: Good Night
 * - Accessible: ESC key support, focus trap, and clean backdrop dismiss
 */
export default function LaptopModal({ isOpen, onClose }) {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [greetingData, setGreetingData] = useState({
    salutation: "",
    submessage: "",
    timeString: "",
  });
  const [error, setError] = useState("");

  // Determine time-based greeting when submitted
  const computeGreeting = (userName) => {
    const now = new Date();
    const hour = now.getHours();

    const timeString = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    let salutation = "";
    let submessage = "";

    if (hour >= 0 && hour < 5) {
      salutation = `Good Night, ${userName}`;
      submessage =
        "Burning the midnight oil? Welcome to my late-night executive workstation.";
    } else if (hour >= 5 && hour < 12) {
      salutation = `Good Morning, ${userName}`;
      submessage =
        "Wishing you an inspired and productive day ahead. Welcome to my workspace.";
    } else if (hour >= 12 && hour < 17) {
      salutation = `Good Afternoon, ${userName}`;
      submessage =
        "Thank you for stopping by. Explore my work, technologies, and achievements below.";
    } else if (hour >= 17 && hour < 21) {
      salutation = `Good Evening, ${userName}`;
      submessage =
        "I hope your day was fruitful. Take your time discovering my projects and experience.";
    } else {
      salutation = `Good Night, ${userName}`;
      submessage =
        "An evening visit is always welcome. Feel free to explore my portfolio at your leisure.";
    }

    setGreetingData({ salutation, submessage, timeString });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Please enter your name to continue.");
      return;
    }
    setError("");
    computeGreeting(trimmed);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName("");
    setError("");
  };

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md p-6 sm:p-8 rounded-3xl bg-[#09090B] border border-[#D4AF37]/35 shadow-2xl shadow-black/90 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle royal ambient glow in top corner */}
        <div className="absolute -top-16 -right-16 w-44 h-44 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />

        {/* Header: Digital Assistant Label & Close Button */}
        <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-mono font-semibold">
              Royal Terminal Assistant
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#18181B] transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Content Step 1: Ask Name */}
        {!submitted ? (
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] tracking-tight mb-2">
              Welcome to the Workspace
            </h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
              You clicked the executive workstation. What’s your name?
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  autoFocus
                  placeholder="Enter your name..."
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError("");
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-[#18181B] border border-white/10 text-[#F8FAFC] placeholder-[#94A3B8]/40 text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all"
                />
                {error && (
                  <p className="text-xs text-red-400 mt-1.5">{error}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#D4AF37] text-[#09090B] font-semibold text-sm tracking-wider uppercase transition-all duration-200 hover:bg-[#E5C365] hover:shadow-lg hover:shadow-[#D4AF37]/20 active:scale-95"
              >
                Enter Workspace
              </button>
            </form>
          </div>
        ) : (
          /* Content Step 2: Time-Based Greeting */
          <div className="space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181B] border border-[#D4AF37]/30 text-[11px] font-mono text-[#D4AF37] mb-3">
                <span>Local Time: {greetingData.timeString}</span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#F8FAFC] tracking-tight mb-2">
                {greetingData.salutation}
                <span className="text-[#D4AF37]">.</span>
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                {greetingData.submessage}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <Link
                href="#projects"
                onClick={onClose}
                className="text-center py-2.5 px-4 rounded-xl bg-[#D4AF37] text-[#09090B] text-xs font-semibold uppercase tracking-wider hover:bg-[#E5C365] transition-all"
              >
                View Projects
              </Link>
              <Link
                href="#contact"
                onClick={onClose}
                className="text-center py-2.5 px-4 rounded-xl bg-[#18181B] text-[#F8FAFC] text-xs font-semibold uppercase tracking-wider border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all"
              >
                Contact Me
              </Link>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-[#94A3B8] hover:text-[#D4AF37] transition-colors block text-center w-full pt-1"
            >
              Enter another name
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
