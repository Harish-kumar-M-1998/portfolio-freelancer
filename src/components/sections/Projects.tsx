"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Full Stack",
    problem:
      "Client had a Shopify store with poor performance, no custom logic, and rising monthly costs.",
    solution:
      "Built a custom MERN-stack storefront with SSR via Next.js, optimized checkout flow, and Redis caching.",
    impact: "3× faster page loads · 40% increase in conversions · Reduced infra costs by 60%",
    stack: ["Next.js", "Node.js", "MongoDB", "Redis", "Stripe", "Docker"],
    gradient: "from-[#8b0000]/20 to-[#c41e3a]/5",
    accentColor: "#c41e3a",
    year: "2024",
  },
  {
    id: 2,
    title: "SaaS Analytics Dashboard",
    category: "PERN Stack",
    problem:
      "Startup needed a real-time analytics platform to track user behavior across a B2B product.",
    solution:
      "Designed and built a PERN-stack dashboard with WebSocket live updates, complex SQL aggregations, and role-based access control.",
    impact: "Real-time insights for 500+ users · Sub-200ms query response · Saved 20h/week manual reporting",
    stack: ["React", "Node.js", "PostgreSQL", "WebSockets", "Chart.js", "AWS"],
    gradient: "from-[#1a1a2e]/40 to-[#16213e]/20",
    accentColor: "#d4af37",
    year: "2024",
  },
  {
    id: 3,
    title: "Booking & Scheduling API",
    category: "Backend / API",
    problem:
      "A healthcare client had a manual booking system causing scheduling conflicts and missed appointments.",
    solution:
      "Built a RESTful API with conflict detection, automated reminders via Twilio, and a calendar sync integration.",
    impact: "Zero double-bookings · 35% fewer no-shows · Integrated in < 2 weeks",
    stack: ["Express", "PostgreSQL", "Twilio", "Google Calendar API", "JWT", "Docker"],
    gradient: "from-[#0a1628]/40 to-[#0d2137]/20",
    accentColor: "#60a5fa",
    year: "2023",
  },
  {
    id: 4,
    title: "Multi-Tenant CMS",
    category: "Full Stack",
    problem:
      "Agency needed one CMS to manage content for 15+ client websites with isolated data and custom branding.",
    solution:
      "Built a multi-tenant Next.js CMS with subdomain routing, per-tenant schemas in MongoDB, and a drag-and-drop page builder.",
    impact: "Manages 15+ sites · 80% faster content updates · Zero data bleed between tenants",
    stack: ["Next.js", "MongoDB", "Express", "Cloudinary", "Tailwind", "Vercel"],
    gradient: "from-[#1a0a00]/40 to-[#2d1200]/20",
    accentColor: "#f97316",
    year: "2023",
  },
];

/**
 * Projects section with interactive project cards
 */
export default function Projects() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="projects" className="section-padding relative">
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(139,0,0,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          eyebrow="Selected Work"
          title="Projects That"
          titleHighlight="Moved the Needle"
          description="Every project starts with a business problem. Here's how I've helped clients achieve real, measurable outcomes."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isActive={active === project.id}
              onToggle={() =>
                setActive(active === project.id ? null : project.id)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  isActive,
  onToggle,
}: {
  project: (typeof projects)[0];
  index: number;
  isActive: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <motion.div
        whileHover={{ scale: 1.01 }}
        onClick={onToggle}
        className={`relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 bg-gradient-to-br ${project.gradient}`}
        style={{
          border: isActive
            ? `1px solid ${project.accentColor}40`
            : "1px solid rgba(255,255,255,0.04)",
          boxShadow: isActive
            ? `0 0 40px ${project.accentColor}15, inset 0 0 40px rgba(0,0,0,0.3)`
            : "0 4px 24px rgba(0,0,0,0.4)",
        }}
      >
        {/* Card header */}
        <div className="p-7 pb-5">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span
                className="text-xs font-mono tracking-widest uppercase mb-2 block"
                style={{ color: project.accentColor }}
              >
                {project.category} · {project.year}
              </span>
              <h3 className="text-2xl font-bold text-[#f0f0f0] tracking-tight">
                {project.title}
              </h3>
            </div>
            <motion.div
              animate={{ rotate: isActive ? 45 : 0 }}
              transition={{ duration: 0.3 }}
              className="w-8 h-8 rounded-full border border-[rgba(255,255,255,0.1)] flex items-center justify-center flex-shrink-0 mt-1"
            >
              <svg className="w-4 h-4 text-[#6b6b6b]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </motion.div>
          </div>

          {/* Problem */}
          <p className="text-[#5a5a5a] text-sm leading-relaxed mb-4">
            <span className="text-[#3d3d3d] font-semibold text-xs uppercase tracking-wider block mb-1">
              The Problem
            </span>
            {project.problem}
          </p>

          {/* Tech stack chips */}
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-xs font-mono"
                style={{
                  background: `${project.accentColor}10`,
                  color: project.accentColor,
                  border: `1px solid ${project.accentColor}25`,
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Expandable details */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div
                className="mx-7 mb-7 rounded-xl p-5"
                style={{
                  background: "rgba(0,0,0,0.3)",
                  border: `1px solid ${project.accentColor}20`,
                }}
              >
                <div className="mb-4">
                  <span className="text-[#3d3d3d] font-semibold text-xs uppercase tracking-wider block mb-2">
                    The Solution
                  </span>
                  <p className="text-[#7a7a7a] text-sm leading-relaxed">
                    {project.solution}
                  </p>
                </div>
                <div>
                  <span className="text-[#3d3d3d] font-semibold text-xs uppercase tracking-wider block mb-2">
                    Impact
                  </span>
                  <p
                    className="text-sm font-mono"
                    style={{ color: project.accentColor }}
                  >
                    {project.impact}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
