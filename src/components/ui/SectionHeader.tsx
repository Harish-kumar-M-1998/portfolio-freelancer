"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  titleHighlight?: string;
  description?: string;
  align?: "left" | "center";
}

/**
 * Reusable animated section header component
 */
export default function SectionHeader({
  eyebrow,
  title,
  titleHighlight,
  description,
  align = "center",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col gap-4 mb-16 md:mb-20 ${alignClass}`}
    >
      {eyebrow && (
        <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#d4af37] flex items-center gap-3">
          <span className="w-8 h-px bg-[#d4af37]" />
          {eyebrow}
          <span className="w-8 h-px bg-[#d4af37]" />
        </span>
      )}
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
        {title}{" "}
        {titleHighlight && (
          <span
            style={{
              background: "linear-gradient(135deg, #d4af37 0%, #f0d060 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {titleHighlight}
          </span>
        )}
      </h2>
      {description && (
        <p className="text-[#6b6b6b] max-w-2xl text-lg leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
