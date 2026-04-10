"use client";

import { useState } from "react";
import { motion } from "framer-motion";

/**
 * Contact section with form, availability notice, and social links
 */
export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    project: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulated send — replace with your actual email service
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
    setFormState({ name: "", email: "", project: "", message: "" });
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(196,30,58,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#d4af37] flex items-center gap-3 justify-center mb-6">
            <span className="w-8 h-px bg-[#d4af37]" />
            Get In Touch
            <span className="w-8 h-px bg-[#d4af37]" />
          </span>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-[#f0f0f0]">
            Let&apos;s Build{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #d4af37, #f0d060)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Something
            </span>
          </h2>

          {/* Availability badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/30 bg-green-500/5 text-sm text-green-400">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Open for freelance work — Taking projects for Q2 2026
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left info column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            <div>
              <h3 className="text-lg font-semibold text-[#f0f0f0] mb-2">
                Start a conversation
              </h3>
              <p className="text-sm text-[#5a5a5a] leading-relaxed">
                Have a project in mind? Want to explore if we&apos;re a good fit?
                I respond within 24 hours and offer a free 30-min discovery call.
              </p>
            </div>

            {/* Contact details */}
            <div className="flex flex-col gap-4">
              <a
                href="mailto:harishkumar@example.com"
                className="group flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-white/[0.03]"
                style={{ border: "1px solid rgba(255,255,255,0.1)" }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(196,30,58,0.1)", color: "#c41e3a" }}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[#3d3d3d] mb-0.5">Email</p>
                  <p className="text-sm text-[#a0a0a0] group-hover:text-[#d4af37] transition-colors">
                    harishkumar@example.com
                  </p>
                </div>
              </a>

              <a
                href="https://linkedin.com/in/harishkumar"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-white/[0.03]"
                style={{ border: "1px solid rgba(255,255,255,0.1)" }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(212,175,55,0.1)", color: "#d4af37" }}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[#3d3d3d] mb-0.5">LinkedIn</p>
                  <p className="text-sm text-[#a0a0a0] group-hover:text-[#d4af37] transition-colors">
                    linkedin.com/in/harishkumar
                  </p>
                </div>
              </a>

              <a
                href="https://github.com/harishkumar"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-white/[0.03]"
                style={{ border: "1px solid rgba(255,255,255,0.1)" }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(96,165,250,0.1)", color: "#60a5fa" }}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[#3d3d3d] mb-0.5">GitHub</p>
                  <p className="text-sm text-[#a0a0a0] group-hover:text-[#d4af37] transition-colors">
                    github.com/harishkumar
                  </p>
                </div>
              </a>
            </div>

            {/* Response time note */}
            <p className="text-xs text-[#3d3d3d] font-mono">
              ⚡ Typically responds within 24 hours
            </p>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl p-8"
              style={{
                background: "#0d0d0d",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <FormField
                  label="Your Name"
                  id="name"
                  type="text"
                  placeholder="John Smith"
                  value={formState.name}
                  onChange={(v) => setFormState((s) => ({ ...s, name: v }))}
                />
                <FormField
                  label="Email Address"
                  id="email"
                  type="email"
                  placeholder="john@company.com"
                  value={formState.email}
                  onChange={(v) => setFormState((s) => ({ ...s, email: v }))}
                />
              </div>

              <div className="mb-5">
                <FormField
                  label="Project Type"
                  id="project"
                  type="text"
                  placeholder="e.g. SaaS Dashboard, E-commerce Platform..."
                  value={formState.project}
                  onChange={(v) => setFormState((s) => ({ ...s, project: v }))}
                />
              </div>

              <div className="mb-6">
                <label className="block text-xs font-mono uppercase tracking-wider text-[#3d3d3d] mb-2">
                  Tell me about your project
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Describe your project, goals, timeline, and budget range..."
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, message: e.target.value }))
                  }
                  className="w-full bg-transparent rounded-xl px-4 py-3 text-sm text-[#a0a0a0] placeholder-[#2a2a2a] resize-none outline-none focus:border-[rgba(212,175,55,0.4)] transition-colors"
                  style={{ border: "1px solid rgba(255,255,255,0.1)" }}
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={status === "sending" || status === "sent"}
                className="w-full py-4 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden"
                style={{
                  background:
                    status === "sent"
                      ? "rgba(52,211,153,0.15)"
                      : "linear-gradient(135deg, #c41e3a, #8b0000)",
                  border:
                    status === "sent"
                      ? "1px solid rgba(52,211,153,0.3)"
                      : "none",
                  color: status === "sent" ? "#34d399" : "#f0f0f0",
                  boxShadow:
                    status !== "sent"
                      ? "0 0 30px rgba(196,30,58,0.25)"
                      : "none",
                }}
              >
                {status === "idle" && (
                  <>
                    Send Message
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </>
                )}
                {status === "sending" && (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Sending...
                  </>
                )}
                {status === "sent" && (
                  <>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Message Sent!
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FormField({
  label,
  id,
  type,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  id: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-mono uppercase tracking-wider text-[#3d3d3d] mb-2"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent rounded-xl px-4 py-3 text-sm text-[#a0a0a0] placeholder-[#2a2a2a] outline-none focus:border-[rgba(212,175,55,0.4)] transition-colors"
        style={{ border: "1px solid rgba(255,255,255,0.1)" }}
      />
    </div>
  );
}
