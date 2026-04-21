"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Download, ExternalLink } from "lucide-react";

const experience = [
  {
    role: "AI Research & Development",
    org: "Independent / Freelance",
    period: "2023 — Present",
    points: [
      "Built and deployed 8+ machine learning models across classification, regression, NLP, and computer vision tasks",
      "Developed algorithmic trading systems with backtesting frameworks, risk management, and portfolio optimization",
      "Created IoT + ML pipelines connecting ESP32/Arduino sensors to cloud inference endpoints",
      "Published research report on ML applications in quantitative finance covering supervised and RL methods",
    ],
  },
  {
    role: "Data Science Projects",
    org: "Academic & Personal Research",
    period: "2022 — 2023",
    points: [
      "Applied physics-based mathematical modeling to financial time series prediction problems",
      "Conducted statistical analysis of large scientific datasets using Python, NumPy, and R",
      "Implemented Monte Carlo simulations for options pricing and risk scenario analysis",
      "Built interactive data visualization dashboards using Matplotlib, Seaborn, and Plotly",
    ],
  },
  {
    role: "Physics Undergraduate Researcher",
    org: "University",
    period: "2019 — 2024",
    points: [
      "Specialized in computational physics and numerical simulation methods",
      "Used Python extensively for data analysis, visualization, and physics simulation",
      "Developed strong mathematical foundation in linear algebra, statistics, and calculus",
      "Applied numerical methods to solve complex differential equations and wave mechanics problems",
    ],
  },
];

const certifications = [
  { name: "Machine Learning Specialization", issuer: "DeepLearning.AI / Coursera", color: "#c9a84c" },
  { name: "Deep Learning Specialization", issuer: "DeepLearning.AI", color: "#60a5fa" },
  { name: "TensorFlow Developer Certificate", issuer: "Google", color: "#c9a84c" },
  { name: "Python for Data Science & AI", issuer: "IBM / Coursera", color: "#60a5fa" },
  { name: "Algorithmic Trading & Quant Strategies", issuer: "QuantInsti", color: "#c9a84c" },
  { name: "Statistics with Python", issuer: "University of Michigan / Coursera", color: "#60a5fa" },
];

export function ResumeContent() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12">
      {/* Left column */}
      <div>
        {/* Experience */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-[0.7rem] tracking-[0.25em] uppercase text-gold">
              Experience
            </span>
            <span
              className="flex-1 h-px"
              style={{
                background: "linear-gradient(90deg, rgba(255,255,255,0.12), transparent)",
              }}
            />
          </div>

          <div className="space-y-8">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.12 }}
                className="relative pl-5"
              >
                <div
                  className="absolute left-0 top-1.5 w-1.5 h-1.5 rounded-full border"
                  style={{ borderColor: "#c9a84c", background: "transparent" }}
                />
                <h3 className="font-semibold text-white text-[0.95rem] mb-0.5">
                  {exp.role}
                </h3>
                <p className="text-blue-light text-[0.85rem] mb-0.5">{exp.org}</p>
                <p className="font-mono text-[0.72rem] text-muted mb-3">{exp.period}</p>
                <ul className="space-y-1.5">
                  {exp.points.map((pt) => (
                    <li
                      key={pt}
                      className="text-[0.83rem] text-silver leading-relaxed pl-4 relative"
                    >
                      <span className="absolute left-0 text-muted">—</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Education */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-[0.7rem] tracking-[0.25em] uppercase text-gold">
              Education
            </span>
            <span
              className="flex-1 h-px"
              style={{
                background: "linear-gradient(90deg, rgba(255,255,255,0.12), transparent)",
              }}
            />
          </div>

          <div className="relative pl-5">
            <div
              className="absolute left-0 top-1.5 w-1.5 h-1.5 rounded-full border"
              style={{ borderColor: "#c9a84c" }}
            />
            <h3 className="font-semibold text-white text-[0.95rem] mb-0.5">
              BSc Physics
            </h3>
            <p className="text-blue-light text-[0.85rem] mb-0.5">
              University — Graduated 2024
            </p>
            <p className="font-mono text-[0.72rem] text-muted mb-3">2019 — 2024</p>
            <ul className="space-y-1.5">
              {[
                "Focus on computational physics, mathematical methods, classical & quantum mechanics",
                "Extensive use of Python for numerical simulation, data analysis, and visualization",
                "Strong quantitative foundation: linear algebra, differential equations, statistics",
              ].map((pt) => (
                <li key={pt} className="text-[0.83rem] text-silver leading-relaxed pl-4 relative">
                  <span className="absolute left-0 text-muted">—</span>
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </motion.section>
      </div>

      {/* Right column */}
      <div>
        {/* Download card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-2xl p-6 text-center mb-6"
          style={{
            background: "linear-gradient(135deg, rgba(201,168,76,0.1), rgba(59,130,246,0.07))",
            border: "1px solid rgba(201,168,76,0.22)",
          }}
        >
          <div className="text-4xl mb-3">📄</div>
          <h3 className="font-display font-bold text-lg mb-1.5">Full Resume</h3>
          <p className="text-[0.83rem] text-silver mb-5 leading-relaxed">
            Download the complete CV with all details, projects, and references.
          </p>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm tracking-wider uppercase text-black"
            style={{ background: "linear-gradient(135deg, #c9a84c, #b8943d)" }}
          >
            <Download size={15} /> Download PDF
          </motion.button>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-[0.7rem] tracking-[0.25em] uppercase text-gold">
              Certifications
            </span>
            <span
              className="flex-1 h-px"
              style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.12), transparent)" }}
            />
          </div>

          <div className="space-y-2.5">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.07 }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/[0.07]"
                style={{ background: "#13131f" }}
              >
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: cert.color }}
                />
                <div className="min-w-0">
                  <p className="text-[0.84rem] font-medium text-white truncate">
                    {cert.name}
                  </p>
                  <p className="text-[0.72rem] text-muted">{cert.issuer}</p>
                </div>
                <ExternalLink size={12} className="text-muted flex-shrink-0 ml-auto" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Languages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-[0.7rem] tracking-[0.25em] uppercase text-gold">
              Languages
            </span>
            <span
              className="flex-1 h-px"
              style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.12), transparent)" }}
            />
          </div>
          <div className="space-y-2">
            {[
              { lang: "English", level: "Fluent" },
              { lang: "Hindi", level: "Native" },
              { lang: "Telugu", level: "Conversational" },
            ].map((l) => (
              <div
                key={l.lang}
                className="flex justify-between items-center px-4 py-2.5 rounded-xl border border-white/[0.07]"
                style={{ background: "#13131f" }}
              >
                <span className="text-[0.875rem] text-white">{l.lang}</span>
                <span className="font-mono text-[0.72rem] text-gold">{l.level}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
