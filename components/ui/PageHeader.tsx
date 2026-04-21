"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  titleAccent: string;
  subtitle?: string;
}

export function PageHeader({ eyebrow, title, titleAccent, subtitle }: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="mb-14"
    >
      {/* Eyebrow */}
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-xs tracking-[0.3em] uppercase text-gold">
          {eyebrow}
        </span>
        <span
          className="flex-1 h-px max-w-[80px]"
          style={{
            background: "linear-gradient(90deg, #c9a84c, transparent)",
          }}
        />
      </div>

      {/* Title */}
      <h1
        className="font-display font-black leading-none"
        style={{
          fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          letterSpacing: "-0.03em",
        }}
      >
        <span className="text-white">{title} </span>
        <span className="gradient-accent">{titleAccent}</span>
      </h1>

      {subtitle && (
        <p className="mt-4 text-silver font-light text-lg max-w-xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
