"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "@/lib/utils";

interface SkillBarProps {
  name: string;
  level: number;
  delay: number;
}

function SkillBar({ name, level, delay }: SkillBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-[0.875rem] font-medium text-white/90">{name}</span>
        <span className="font-mono text-[0.72rem] text-muted">{level}%</span>
      </div>
      <div
        className="h-[3px] rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.07)" }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, #c9a84c, #60a5fa)",
            transformOrigin: "left",
          }}
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: level / 100 } : { scaleX: 0 }}
          transition={{
            duration: 1.2,
            delay,
            ease: [0.4, 0, 0.2, 1],
          }}
        />
      </div>
    </div>
  );
}

const categories = [
  {
    key: "programming",
    icon: "⌨",
    label: "Programming",
    data: skills.programming,
  },
  {
    key: "aiData",
    icon: "🤖",
    label: "AI & Data Science",
    data: skills.aiData,
  },
  {
    key: "hardware",
    icon: "🔧",
    label: "Hardware & IoT",
    data: skills.hardware,
  },
  {
    key: "quant",
    icon: "📈",
    label: "Quantitative Finance",
    data: skills.quant,
  },
];

const additionalSkills = [
  "Research Writing",
  "Problem Solving",
  "Mathematical Modelling",
  "Git & Version Control",
  "Physics Simulation",
  "Cloud Computing (AWS)",
  "Docker",
  "Linux / Bash",
  "Academic Writing",
  "System Design",
  "REST APIs",
  "NumPy / SciPy",
];

export function SkillsDisplay() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
        {categories.map((cat, ci) => (
          <motion.div
            key={cat.key}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: ci * 0.12 }}
            className="glass-card p-6"
          >
            <p className="font-mono text-[0.72rem] tracking-[0.2em] uppercase text-gold mb-5 flex items-center gap-2">
              <span>{cat.icon}</span> {cat.label}
            </p>
            {cat.data.map((skill, si) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
                delay={0.1 + ci * 0.08 + si * 0.06}
              />
            ))}
          </motion.div>
        ))}
      </div>

      {/* Additional skills */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <p className="font-mono text-[0.72rem] tracking-[0.2em] uppercase text-gold mb-4">
          Additional Capabilities
        </p>
        <div className="flex flex-wrap gap-2">
          {additionalSkills.map((s, i) => (
            <motion.span
              key={s}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5 + i * 0.04 }}
              className="px-3 py-1.5 rounded-full text-xs font-medium border"
              style={{
                borderColor:
                  i % 3 === 0
                    ? "rgba(201,168,76,0.35)"
                    : i % 3 === 1
                    ? "rgba(96,165,250,0.35)"
                    : "rgba(255,255,255,0.12)",
                color:
                  i % 3 === 0
                    ? "#c9a84c"
                    : i % 3 === 1
                    ? "#60a5fa"
                    : "#a0aec0",
                background:
                  i % 3 === 0
                    ? "rgba(201,168,76,0.07)"
                    : i % 3 === 1
                    ? "rgba(96,165,250,0.07)"
                    : "rgba(255,255,255,0.03)",
              }}
            >
              {s}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
