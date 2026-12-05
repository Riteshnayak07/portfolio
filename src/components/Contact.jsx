"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // "idle" | "submitting" | "success" | "error"
  const [copied, setCopied] = useState(false);

  const contactEmail = "nayakritesh2004@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Please write a message.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long.";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("submitting");

    // Simulate submission delay
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1000);
  };

  return (
    <section id="contact" className="py-28 px-6 sm:px-8 border-t border-white/5 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181B] border border-[#D4AF37]/30 text-xs font-mono text-[#D4AF37] mb-3">
            <span>07 // GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
            Let&apos;s Connect<span className="text-[#D4AF37]">.</span>
          </h2>
          <p className="text-[#94A3B8] text-base sm:text-lg max-w-xl mt-3 leading-relaxed">
            Whether you have an opportunity, a project to collaborate on, or just want to discuss software engineering, my inbox is always open.
          </p>
        </div>

        {/* Main Grid: Left info & Right form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Info Cards (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Availability Status Card */}
            <div className="p-6 rounded-3xl bg-[#18181B] border border-white/5 shadow-xl relative overflow-hidden">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                  Open for Opportunities
                </span>
              </div>
              <p className="text-sm text-[#F8FAFC] font-medium mt-3">
                Available for internships, full-time engineering roles, and select technical collaborations.
              </p>
              <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-[#94A3B8]">
                <span>Response Time:</span>
                <span className="font-mono text-[#D4AF37] font-semibold">&lt; 24 Hours</span>
              </div>
            </div>

            {/* Email Card with Copy Action */}
            <div className="p-6 rounded-3xl bg-[#18181B] border border-white/5 hover:border-[#D4AF37]/30 transition-all shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#09090B] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.75}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase text-[#94A3B8]/70 tracking-wider block">
                      Direct Email
                    </span>
                    <a
                      href={`mailto:${contactEmail}`}
                      className="text-sm font-semibold text-[#F8FAFC] hover:text-[#D4AF37] transition-colors"
                    >
                      {contactEmail}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg bg-[#09090B] hover:bg-[#D4AF37] hover:text-[#09090B] border border-white/10 text-xs font-mono text-[#94A3B8] transition-all flex items-center gap-1.5"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <>
                      <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"
                        />
                      </svg>
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-3xl bg-[#18181B] border border-white/5 hover:border-[#D4AF37]/30 transition-all shadow-xl flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#09090B] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:scale-105 transition-transform">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c-.92 0-1.66-.74-1.66-1.66s.74-1.66 1.66-1.66 1.66.74 1.66 1.66-.74 1.66-1.66 1.66m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs font-mono uppercase text-[#94A3B8]/70 tracking-wider block">
                    Professional Network
                  </span>
                  <span className="text-sm font-semibold text-[#F8FAFC] group-hover:text-[#D4AF37] transition-colors">
                    linkedin.com/in/ritesh-nayak
                  </span>
                </div>
              </div>
              <svg className="w-4 h-4 text-[#94A3B8] group-hover:text-[#D4AF37] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>

            {/* GitHub Card */}
            <a
              href="https://github.com/riteshnayak"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-3xl bg-[#18181B] border border-white/5 hover:border-[#D4AF37]/30 transition-all shadow-xl flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#09090B] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:scale-105 transition-transform">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs font-mono uppercase text-[#94A3B8]/70 tracking-wider block">
                    Source Repositories
                  </span>
                  <span className="text-sm font-semibold text-[#F8FAFC] group-hover:text-[#D4AF37] transition-colors">
                    github.com/riteshnayak
                  </span>
                </div>
              </div>
              <svg className="w-4 h-4 text-[#94A3B8] group-hover:text-[#D4AF37] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>

            {/* Location Note */}
            <div className="p-5 rounded-2xl bg-[#09090B] border border-white/5 flex items-center gap-3 text-xs text-[#94A3B8]">
              <svg className="w-4 h-4 text-[#D4AF37] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Bengaluru, India (Open to Relocation &amp; Worldwide Remote)</span>
            </div>
          </div>

          {/* Right Column: Interactive Form Card (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#18181B] border border-white/5 shadow-2xl relative">
              {status === "success" ? (
                // Success State Screen
                <div className="py-12 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] mb-6">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-[#F8FAFC] mb-2">Message Sent Successfully</h3>
                  <p className="text-[#94A3B8] text-sm max-w-md mb-8 leading-relaxed">
                    Thank you for reaching out! Your message has been received, and I will review and reply within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="px-6 py-2.5 rounded-full bg-[#D4AF37] text-[#09090B] font-semibold text-xs uppercase tracking-wider hover:bg-[#b89528] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                // Active Form
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-[#F8FAFC]">Send a Direct Message</h3>
                    <p className="text-xs text-[#94A3B8] mt-1">Fill in the fields below and I will respond promptly.</p>
                  </div>

                  {/* Name and Email Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                        Your Name <span className="text-[#D4AF37]">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={`w-full px-4 py-3 rounded-xl bg-[#09090B] border text-sm text-[#F8FAFC] placeholder-[#94A3B8]/40 focus:outline-none transition-colors ${
                          errors.name
                            ? "border-rose-500/70 focus:border-rose-500"
                            : "border-white/10 focus:border-[#D4AF37]"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-rose-400 mt-1.5 font-mono">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                        Your Email <span className="text-[#D4AF37]">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className={`w-full px-4 py-3 rounded-xl bg-[#09090B] border text-sm text-[#F8FAFC] placeholder-[#94A3B8]/40 focus:outline-none transition-colors ${
                          errors.email
                            ? "border-rose-500/70 focus:border-rose-500"
                            : "border-white/10 focus:border-[#D4AF37]"
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-rose-400 mt-1.5 font-mono">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                      Subject <span className="text-[#D4AF37]">*</span>
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Project Opportunity / Collaboration / Inquiry"
                      className={`w-full px-4 py-3 rounded-xl bg-[#09090B] border text-sm text-[#F8FAFC] placeholder-[#94A3B8]/40 focus:outline-none transition-colors ${
                        errors.subject
                          ? "border-rose-500/70 focus:border-rose-500"
                          : "border-white/10 focus:border-[#D4AF37]"
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-xs text-rose-400 mt-1.5 font-mono">{errors.subject}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                      Message <span className="text-[#D4AF37]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your project, timeline, questions, or message..."
                      className={`w-full px-4 py-3 rounded-xl bg-[#09090B] border text-sm text-[#F8FAFC] placeholder-[#94A3B8]/40 focus:outline-none transition-colors resize-none ${
                        errors.message
                          ? "border-rose-500/70 focus:border-rose-500"
                          : "border-white/10 focus:border-[#D4AF37]"
                      }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-rose-400 mt-1.5 font-mono">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#D4AF37] text-[#09090B] font-bold text-xs uppercase tracking-widest hover:bg-[#b89528] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/15"
                    >
                      {status === "submitting" ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-[#09090B]" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>Transmitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Transmit Message</span>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
