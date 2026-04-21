"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { projects } from "@/lib/utils";

const filters = [
  { value: "all", label: "All" },
  { value: "ai", label: "AI / ML" },
  { value: "quant", label: "Quant Finance" },
  { value: "hardware", label: "Hardware" },
  { value: "web", label: "Web Dev" },
  { value: "research", label: "Research" },
];

const catLabel: Record<string, string> = {
  ai: "AI / ML",
  quant: "Quant Finance",
  hardware: "Hardware",
  web: "Web Dev",
  research: "Research",
};

export function ProjectsGrid() {
  const [active, setActive] = useState("all");

  const filtered =
    active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      {/* Filter buttons */}
      <div className="flex flex-wrap gap-2 mb-10">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setActive(f.value)}
            className="px-4 py-1.5 rounded-full text-xs font-medium tracking-wider border transition-all duration-200"
            style={
              active === f.value
                ? {
                    borderColor: "rgba(201,168,76,0.6)",
                    color: "#c9a84c",
                    background: "rgba(201,168,76,0.1)",
                  }
                : {
                    borderColor: "rgba(255,255,255,0.1)",
                    color: "#6b7280",
                    background: "transparent",
                  }
            }
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35 }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl overflow-hidden border border-white/[0.07] hover:border-gold/30 transition-all duration-400"
              style={{ background: "#13131f" }}
            >
              {/* Top accent */}
              <div
                className="h-[2px] w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(90deg, #c9a84c, #3b82f6)" }}
              />

              <div className="p-6">
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ background: project.iconBg }}
                  >
                    {project.icon}
                  </div>
                  <span
                    className="font-mono text-[0.65rem] tracking-[0.1em] uppercase px-3 py-1 rounded-full border"
                    style={{
                      borderColor: "rgba(201,168,76,0.3)",
                      color: "#c9a84c",
                    }}
                  >
                    {catLabel[project.category] ?? project.category}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-white mb-2 leading-snug">
                  {project.title}
                </h3>
                <p className="text-[0.82rem] text-silver leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[0.65rem] px-2 py-0.5 rounded"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        color: "#6b7280",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[0.78rem] font-medium border transition-all duration-200"
                    style={{
                      borderColor: "rgba(201,168,76,0.3)",
                      color: "#c9a84c",
                      background: "rgba(201,168,76,0.07)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background =
                        "rgba(201,168,76,0.15)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background =
                        "rgba(201,168,76,0.07)";
                    }}
                  >
                    <ExternalLink size={12} /> Live Demo
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[0.78rem] font-medium text-silver transition-all duration-200 border border-white/[0.08] hover:border-white/20 hover:text-white"
                  >
                    <Github size={12} /> GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
