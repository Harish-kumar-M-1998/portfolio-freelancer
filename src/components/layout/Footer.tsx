"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative border-t py-12"
      style={{ borderColor: "rgba(212,175,55,0.08)" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="text-lg font-bold tracking-tight">
            <span className="text-[#f0f0f0]">Harish</span>
            <span
              style={{
                background: "linear-gradient(135deg, #d4af37, #f0d060)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              .dev
            </span>
          </div>

          {/* Center copy */}
          <p className="text-xs text-[#2a2a2a] font-mono text-center">
            © {currentYear} Harish Kumar. Crafted with Next.js + Framer Motion.
          </p>

          {/* Back to top */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-xs text-[#3d3d3d] hover:text-[#d4af37] transition-colors font-mono flex items-center gap-2"
          >
            Back to top
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
