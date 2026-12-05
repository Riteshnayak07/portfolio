"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Certifications", href: "#certifications" },
  { name: "Strengths", href: "#strengths" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#09090B]/85 backdrop-blur-md border-b border-[#D4AF37]/15 py-3 shadow-lg shadow-black/40"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Logo / Monogram */}
        <Link
          href="#home"
          className="group flex items-center gap-2 text-lg font-semibold tracking-wider text-[#F8FAFC] transition-colors"
        >
          <span className="w-8 h-8 rounded-lg bg-[#18181B] border border-[#D4AF37]/30 flex items-center justify-center text-xs font-bold text-[#D4AF37] group-hover:border-[#D4AF37] transition-all">
            RN
          </span>
          <span className="text-sm font-medium tracking-widest uppercase">
            Ritesh Nayak
            <span className="text-[#D4AF37] ml-0.5">.</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#94A3B8]"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="transition-colors duration-200 hover:text-[#D4AF37] relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Action CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="#resume"
            className="px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-[#D4AF37] border border-[#D4AF37]/40 rounded-full hover:bg-[#D4AF37] hover:text-[#09090B] transition-all duration-200"
          >
            Resume
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          className="md:hidden p-2 rounded-lg text-[#F8FAFC] hover:text-[#D4AF37] hover:bg-[#18181B] transition-colors focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
        >
          {mobileMenuOpen ? (
            // Close (X) Icon
            <svg
              className="w-6 h-6"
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
          ) : (
            // Hamburger Icon
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#09090B]/95 backdrop-blur-xl border-b border-[#D4AF37]/20 px-6 py-6 transition-all">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-[#94A3B8] hover:text-[#D4AF37] py-1 border-b border-white/5 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href="#resume"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center w-full py-2.5 text-xs font-semibold tracking-wider uppercase text-[#09090B] bg-[#D4AF37] rounded-lg transition-all"
              >
                View Resume
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
