"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";

const skillCategories = [
  {
    category: "Frontend",
    icon: "◈",
    color: "#c41e3a",
    skills: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 92 },
      { name: "TypeScript", level: 88 },
      { name: "Tailwind CSS", level: 94 },
      { name: "Framer Motion", level: 82 },
      { name: "Redux / Zustand", level: 85 },
    ],
  },
  {
    category: "Backend",
    icon: "◉",
    color: "#d4af37",
    skills: [
      { name: "Node.js", level: 93 },
      { name: "Express.js", level: 94 },
      { name: "PostgreSQL", level: 88 },
      { name: "MongoDB", level: 90 },
      { name: "REST APIs", level: 96 },
      { name: "GraphQL", level: 78 },
    ],
  },
  {
    category: "DevOps & Tools",
    icon: "◎",
    color: "#60a5fa",
    skills: [
      { name: "Docker", level: 84 },
      { name: "AWS / Vercel", level: 82 },
      { name: "CI/CD Pipelines", level: 80 },
      { name: "Git / GitHub", level: 95 },
      { name: "Nginx", level: 76 },
      { name: "Linux Server", level: 80 },
    ],
  },
];

const techLogos = [
  "React", "Next.js", "Node.js", "PostgreSQL", "MongoDB",
  "Docker", "TypeScript", "Express", "Redis", "AWS",
  "Tailwind", "GraphQL", "Git", "Vercel", "Linux",
];

/**
 * Skills section with animated progress bars and tech grid
 */
export default function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      {/* Subtle gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 80% 20%, rgba(212,175,55,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          eyebrow="Tech Stack"
          title="Tools I've"
          titleHighlight="Mastered"
          description="Proficient across the full stack — from pixel-perfect UIs to production-grade APIs and deployment pipelines."
        />

        {/* Skill categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {skillCategories.map((cat, catIndex) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.8,
                delay: catIndex * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-2xl p-7"
              style={{
                background: "#0d0d0d",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-7">
                <span className="text-2xl" style={{ color: cat.color }}>
                  {cat.icon}
                </span>
                <h3 className="text-lg font-semibold text-[#f0f0f0]">
                  {cat.category}
                </h3>
              </div>

              {/* Skill bars */}
              <div className="flex flex-col gap-5">
                {cat.skills.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    color={cat.color}
                    delay={catIndex * 0.15 + i * 0.06}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rolling tech marquee */}
        <div className="overflow-hidden relative">
          <div
            className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, #050505, transparent)",
            }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
            style={{
              background:
                "linear-gradient(to left, #050505, transparent)",
            }}
          />
          <motion.div
            className="flex gap-6 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              duration: 25,
              ease: "linear",
            }}
          >
            {[...techLogos, ...techLogos].map((tech, i) => (
              <span
                key={`${tech}-${i}`}
                className="px-5 py-2 rounded-full text-sm font-mono text-[#3d3d3d] border border-[rgba(255,255,255,0.1)] flex-shrink-0"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SkillBar({
  skill,
  color,
  delay,
}: {
  skill: { name: string; level: number };
  color: string;
  delay: number;
}) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-[#a0a0a0]">{skill.name}</span>
        <span className="text-xs font-mono" style={{ color }}>
          {skill.level}%
        </span>
      </div>
      <div className="h-px bg-[rgba(255,255,255,0.1)] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}80, ${color})`,
            boxShadow: `0 0 8px ${color}50`,
          }}
        />
      </div>
    </div>
  );
}
