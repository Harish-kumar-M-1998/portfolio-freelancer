"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";

// Dynamically import 3D component to avoid SSR issues
const ParticleField = dynamic(
  () => import("@/components/three/ParticleField"),
  { ssr: false }
);

const words = ["Scalable.", "Performant.", "Production-Ready."];

/**
 * Hero section with animated headline, 3D particles, and CTAs
 */
export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Parallax effects on scroll
  const y = useTransform(scrollY, [0, 600], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 3D Particle background */}
      <ParticleField />

      {/* Radial gradient overlays for depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(139,0,0,0.08) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, #050505 0%, transparent 100%)",
        }}
      />

      {/* Grid overlay for premium feel */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center"
      >
        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(212,175,55,0.25)] bg-[rgba(212,175,55,0.05)] text-sm text-[#d4af37] mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for Freelance Work
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6"
        >
          <span className="text-[#f0f0f0]">I Build Web Apps</span>
          <br />
          <span
            style={{
              background:
                "linear-gradient(135deg, #d4af37 0%, #f0d060 40%, #c41e3a 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            That Drive Results
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-[#6b6b6b] max-w-2xl mx-auto mb-4 leading-relaxed"
        >
          Full Stack Developer (MERN + PERN) crafting{" "}
          <AnimatedWords words={words} />{" "}
          web applications that solve real business problems — not just code that looks good.
        </motion.p>

        {/* Role tag */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-sm font-mono tracking-widest text-[#3d3d3d] uppercase mb-12"
        >
          Harish Kumar — Full Stack Developer
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => handleScroll("#projects")}
            className="group relative px-8 py-4 rounded-full text-sm font-semibold overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, #c41e3a 0%, #8b0000 100%)",
              boxShadow: "0 0 30px rgba(196,30,58,0.3)",
            }}
          >
            <span className="relative z-10 flex items-center gap-2 justify-center">
              View My Work
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>

          <button
            onClick={() => handleScroll("#contact")}
            className="group px-8 py-4 rounded-full text-sm font-semibold border border-[rgba(212,175,55,0.35)] text-[#d4af37] hover:bg-[rgba(212,175,55,0.08)] hover:border-[#d4af37] transition-all duration-300"
          >
            <span className="flex items-center gap-2 justify-center">
              Hire Me
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-12 mt-20 pt-12 border-t border-[rgba(212,175,55,0.08)]"
        >
          {[
            { value: "3+", label: "Years Experience" },
            { value: "20+", label: "Projects Shipped" },
            { value: "100%", label: "Client Satisfaction" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-3xl md:text-4xl font-bold mb-1"
                style={{
                  background: "linear-gradient(135deg, #d4af37, #f0d060)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-[#3d3d3d] uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-[#3d3d3d] tracking-widest uppercase font-mono">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-[#d4af37] to-transparent"
        />
      </motion.div>
    </section>
  );
}

/**
 * Animated cycling words component
 */
function AnimatedWords({ words }: { words: string[] }) {
  const index = useRef(0);

  return (
    <span className="inline-block overflow-hidden">
      <motion.span
        key={index.current}
        className="font-semibold text-[#f0f0f0]"
        style={{
          background: "linear-gradient(135deg, #d4af37, #f0d060)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
        animate={{ opacity: [0, 1, 1, 0], y: [10, 0, 0, -10] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatDelay: 0.5,
          times: [0, 0.1, 0.8, 1],
        }}
        onAnimationComplete={() => {
          index.current = (index.current + 1) % words.length;
        }}
      >
        {words[0]}
      </motion.span>
    </span>
  );
}
