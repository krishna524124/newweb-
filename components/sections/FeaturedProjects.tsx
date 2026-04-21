"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { projects } from "@/lib/utils";

const featured = projects.slice(0, 3);

export function FeaturedProjects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 px-6 bg-charcoal/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-14 flex-wrap gap-4"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs tracking-[0.3em] uppercase text-gold">
                Featured Work
              </span>
              <span
                className="h-px w-16"
                style={{ background: "linear-gradient(90deg, #c9a84c, transparent)" }}
              />
            </div>
            <h2
              className="font-display font-black"
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                letterSpacing: "-0.03em",
              }}
            >
              <span className="text-white">Selected </span>
              <span className="gradient-accent">Projects</span>
            </h2>
          </div>
          <Link href="/projects">
            <motion.span
              whileHover={{ x: 4 }}
              className="inline-flex items-center gap-2 text-sm font-medium text-silver hover:text-white transition-colors cursor-pointer"
            >
              All projects <ArrowRight size={14} />
            </motion.span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.12 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl overflow-hidden border border-white/[0.07] hover:border-gold/30 transition-all duration-400"
              style={{ background: "#13131f" }}
            >
              {/* Top bar accent */}
              <div
                className="h-[2px] w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: "linear-gradient(90deg, #c9a84c, #3b82f6)",
                }}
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
                    className="text-[0.65rem] font-mono tracking-[0.1em] uppercase px-3 py-1 rounded-full border"
                    style={{
                      borderColor: "rgba(201,168,76,0.3)",
                      color: "#c9a84c",
                    }}
                  >
                    {project.category === "ai"
                      ? "AI / ML"
                      : project.category === "quant"
                      ? "Quant"
                      : project.category === "hardware"
                      ? "Hardware"
                      : project.category === "web"
                      ? "Web"
                      : "Research"}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-white mb-2 leading-snug">
                  {project.title}
                </h3>
                <p className="text-[0.82rem] text-silver leading-relaxed mb-4 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-[0.68rem] font-mono px-2 py-0.5 rounded"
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
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-[0.78rem] font-medium transition-all duration-200 border"
                    style={{
                      borderColor: "rgba(201,168,76,0.3)",
                      color: "#c9a84c",
                      background: "rgba(201,168,76,0.06)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background =
                        "rgba(201,168,76,0.14)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background =
                        "rgba(201,168,76,0.06)";
                    }}
                  >
                    <ExternalLink size={12} /> Demo
                  </a>
                  <a
                    href={project.github}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-[0.78rem] font-medium text-silver transition-all duration-200 border border-white/[0.08] hover:border-white/20 hover:text-white"
                  >
                    <Github size={12} /> GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
