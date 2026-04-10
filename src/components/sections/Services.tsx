"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";

const services = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    title: "Full Stack Development",
    description:
      "End-to-end web application development using MERN or PERN stack. From database schema to polished UI — I own the entire build.",
    highlights: [
      "Custom web apps from scratch",
      "SaaS platforms & dashboards",
      "E-commerce & marketplaces",
      "Real-time features (WebSockets)",
    ],
    color: "#c41e3a",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
      </svg>
    ),
    title: "API Development",
    description:
      "Scalable, secure, and well-documented RESTful & GraphQL APIs built for performance and third-party integration.",
    highlights: [
      "REST & GraphQL APIs",
      "Authentication & authorization",
      "Third-party integrations",
      "API documentation (Swagger)",
    ],
    color: "#d4af37",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "Performance Optimization",
    description:
      "Diagnose and fix slow applications. I optimize load times, database queries, and rendering to dramatically improve UX and Core Web Vitals.",
    highlights: [
      "Lighthouse / CWV improvements",
      "Database query optimization",
      "Caching strategies (Redis)",
      "Bundle size reduction",
    ],
    color: "#60a5fa",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z" />
      </svg>
    ),
    title: "Deployment & DevOps",
    description:
      "Production-ready deployments on AWS, Vercel, or VPS. Docker containerization, CI/CD pipelines, and automated workflows.",
    highlights: [
      "Docker & containerization",
      "AWS / Vercel / DigitalOcean",
      "CI/CD with GitHub Actions",
      "Monitoring & uptime setup",
    ],
    color: "#a78bfa",
  },
];

/**
 * Services section with animated cards
 */
export default function Services() {
  return (
    <section id="services" className="section-padding relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 20% 80%, rgba(139,0,0,0.05) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          eyebrow="What I Do"
          title="Services Built for"
          titleHighlight="Business Impact"
          description="I don't just write code — I deliver solutions. Every engagement is focused on your business goals, timeline, and budget."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        {/* Process timeline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 rounded-2xl p-8 md:p-10"
          style={{
            background: "#0d0d0d",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <h3 className="text-xl font-semibold text-[#f0f0f0] mb-8 text-center">
            How We Work Together
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { step: "01", label: "Discovery Call", desc: "Understand your goals and requirements" },
              { step: "02", label: "Proposal", desc: "Scope, timeline, and clear pricing" },
              { step: "03", label: "Build", desc: "Weekly updates with working code" },
              { step: "04", label: "Launch", desc: "Deploy, test, and hand off clean docs" },
            ].map((item, i) => (
              <div key={item.step} className="text-center relative">
                {i < 3 && (
                  <div
                    className="absolute top-5 left-[60%] w-[80%] h-px hidden md:block"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(212,175,55,0.3), transparent)",
                    }}
                  />
                )}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-mono font-bold mx-auto mb-3"
                  style={{
                    background: "rgba(212,175,55,0.1)",
                    border: "1px solid rgba(212,175,55,0.3)",
                    color: "#d4af37",
                  }}
                >
                  {item.step}
                </div>
                <p className="text-sm font-semibold text-[#f0f0f0] mb-1">
                  {item.label}
                </p>
                <p className="text-xs text-[#4a4a4a] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <motion.div
        whileHover={{ scale: 1.01, borderColor: `${service.color}40` }}
        className="group h-full rounded-2xl p-7 relative overflow-hidden transition-all duration-500"
        style={{
          background: "#0d0d0d",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        {/* Hover glow */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 pointer-events-none rounded-2xl transition-opacity duration-500"
          style={{
            background: `radial-gradient(ellipse 60% 60% at 30% 30%, ${service.color}08, transparent)`,
          }}
        />

        {/* Icon */}
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
          style={{
            background: `${service.color}12`,
            border: `1px solid ${service.color}25`,
            color: service.color,
          }}
        >
          {service.icon}
        </div>

        <h3 className="text-xl font-bold text-[#f0f0f0] mb-3 tracking-tight">
          {service.title}
        </h3>
        <p className="text-[#5a5a5a] text-sm leading-relaxed mb-5">
          {service.description}
        </p>

        {/* Highlights list */}
        <ul className="flex flex-col gap-2">
          {service.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2 text-sm text-[#4a4a4a]">
              <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: service.color }} />
              {h}
            </li>
          ))}
        </ul>

        {/* Bottom accent line */}
        <motion.div
          initial={{ width: 0 }}
          whileHover={{ width: "100%" }}
          className="absolute bottom-0 left-0 h-px"
          style={{ background: `linear-gradient(90deg, ${service.color}, transparent)` }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </motion.div>
  );
}
