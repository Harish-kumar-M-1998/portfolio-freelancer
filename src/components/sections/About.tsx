"use client";

import { motion } from "framer-motion";

/**
 * About section — personal, confident intro focused on business impact
 */
export default function About() {
  return (
    <section id="about" className="section-padding relative">
      {/* Side accent line */}
      <div
        className="absolute left-0 top-0 bottom-0 w-px opacity-30"
        style={{
          background:
            "linear-gradient(to bottom, transparent, #c41e3a, transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — visual */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Code card visual */}
            <div
              className="rounded-2xl p-8 relative overflow-hidden"
              style={{
                background: "#0d0d0d",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {/* Terminal header */}
              <div className="flex items-center gap-2 mb-6">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 text-xs font-mono text-[#3d3d3d]">
                  harish.profile.ts
                </span>
              </div>

              <pre className="text-sm font-mono leading-relaxed overflow-x-auto">
                <code>
                  <span className="text-[#4a4a4a]">{"// About Harish Kumar\n"}</span>
                  <span className="text-[#c41e3a]">{"const "}</span>
                  <span className="text-[#d4af37]">{"developer"}</span>
                  <span className="text-[#5a5a5a]">{" = {"}</span>
                  <span className="text-[#3d3d3d]">{"\n"}</span>
                  <span className="text-[#5a5a5a]">{"  "}</span>
                  <span className="text-[#60a5fa]">{"name"}</span>
                  <span className="text-[#5a5a5a]">{": "}</span>
                  <span className="text-[#a3e635]">{'"Harish Kumar"'}</span>
                  <span className="text-[#3d3d3d]">{",\n"}</span>
                  <span className="text-[#60a5fa]">{"  role"}</span>
                  <span className="text-[#5a5a5a]">{": "}</span>
                  <span className="text-[#a3e635]">{'"Full Stack Developer"'}</span>
                  <span className="text-[#3d3d3d]">{",\n"}</span>
                  <span className="text-[#60a5fa]">{"  stacks"}</span>
                  <span className="text-[#5a5a5a]">{": ["}</span>
                  <span className="text-[#a3e635]">{'"MERN"'}</span>
                  <span className="text-[#5a5a5a]">{", "}</span>
                  <span className="text-[#a3e635]">{'"PERN"'}</span>
                  <span className="text-[#5a5a5a]">{"],\n"}</span>
                  <span className="text-[#60a5fa]">{"  focus"}</span>
                  <span className="text-[#5a5a5a]">{": "}</span>
                  <span className="text-[#a3e635]">{'"Business Impact"'}</span>
                  <span className="text-[#3d3d3d]">{",\n"}</span>
                  <span className="text-[#60a5fa]">{"  available"}</span>
                  <span className="text-[#5a5a5a]">{": "}</span>
                  <span className="text-[#c41e3a]">{"true"}</span>
                  <span className="text-[#3d3d3d]">{",\n"}</span>
                  <span className="text-[#5a5a5a]">{"}"}</span>
                </code>
              </pre>

              {/* Floating badges */}
              <div className="flex flex-wrap gap-2 mt-8">
                {["Clean Code", "Fast Delivery", "Clear Comms", "Production-Ready"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-mono"
                    style={{
                      background: "rgba(212,175,55,0.08)",
                      border: "1px solid rgba(212,175,55,0.2)",
                      color: "#d4af37",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Experience badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-5 -right-5 hidden md:flex items-center gap-3 rounded-xl px-4 py-3"
              style={{
                background: "rgba(14,14,14,0.9)",
                border: "1px solid rgba(212,175,55,0.3)",
                backdropFilter: "blur(10px)",
              }}
            >
              <span className="text-2xl font-bold" style={{ color: "#d4af37" }}>
                3+
              </span>
              <span className="text-xs text-[#5a5a5a] leading-tight">
                Years<br />Experience
              </span>
            </motion.div>
          </motion.div>

          {/* Right — text content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#d4af37] flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-[#d4af37]" />
              About Me
            </span>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6 text-[#f0f0f0]">
              I Build Apps That{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #d4af37, #f0d060)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Actually Ship
              </span>
            </h2>

            <div className="flex flex-col gap-4 text-[#5a5a5a] leading-relaxed">
              <p>
                I&apos;m Harish Kumar, a Full Stack Developer who thinks like a product builder.
                I don&apos;t just write code — I understand why each feature matters to your
                business and make sure it&apos;s built to last.
              </p>
              <p>
                With hands-on experience across the MERN and PERN stacks, I&apos;ve worked on
                everything from SaaS dashboards to e-commerce platforms, booking systems to
                real-time APIs. My work ships clean, runs fast, and scales without breaking.
              </p>
              <p>
                What sets me apart is a relentless focus on outcomes. I care about your
                conversion rates, your load times, your users&apos; experience — not just
                checking tasks off a spec.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              {[
                { label: "Projects Shipped", value: "20+" },
                { label: "Technologies", value: "15+" },
                { label: "Avg Delivery", value: "On Time" },
                { label: "Code Reviews", value: "0 WTFs" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl p-4"
                  style={{
                    background: "#0d0d0d",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <div
                    className="text-xl font-bold mb-1"
                    style={{ color: "#d4af37" }}
                  >
                    {item.value}
                  </div>
                  <div className="text-xs text-[#3d3d3d] uppercase tracking-wider">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
