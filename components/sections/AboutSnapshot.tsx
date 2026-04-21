"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Brain, Atom, TrendingUp, Cpu, ArrowRight } from "lucide-react";

const cards = [
  {
    icon: Brain,
    color: "#60a5fa",
    bg: "rgba(59,130,246,0.1)",
    title: "AI & Machine Learning",
    desc: "Building intelligent models that learn, adapt, and solve real-world problems from first principles.",
  },
  {
    icon: Atom,
    color: "#c9a84c",
    bg: "rgba(201,168,76,0.1)",
    title: "Physics Background",
    desc: "Mathematical rigor from physics shapes how I approach complex systems and algorithmic challenges.",
  },
  {
    icon: TrendingUp,
    color: "#4ade80",
    bg: "rgba(34,197,94,0.1)",
    title: "Quantitative Finance",
    desc: "Applying ML to markets — building algorithmic strategies, risk models, and options pricing engines.",
  },
  {
    icon: Cpu,
    color: "#c084fc",
    bg: "rgba(168,85,247,0.1)",
    title: "Hardware Innovation",
    desc: "Arduino, ESP32, Raspberry Pi — bridging software intelligence with physical-world hardware systems.",
  },
];

export function AboutSnapshot() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-gold">
            What I Do
          </span>
          <span
            className="h-px w-16"
            style={{ background: "linear-gradient(90deg, #c9a84c, transparent)" }}
          />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-black mb-14"
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            letterSpacing: "-0.03em",
          }}
        >
          <span className="text-white">Operating at the </span>
          <span className="gradient-accent">Frontier</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass-card p-6 cursor-default"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: card.bg }}
                >
                  <Icon size={22} color={card.color} />
                </div>
                <h3 className="font-semibold text-white text-[0.95rem] mb-2 leading-snug">
                  {card.title}
                </h3>
                <p className="text-muted text-[0.82rem] leading-relaxed">
                  {card.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 text-center"
        >
          <Link href="/about">
            <motion.span
              whileHover={{ x: 4 }}
              className="inline-flex items-center gap-2 text-sm font-medium text-silver hover:text-white transition-colors cursor-pointer"
            >
              Read my full story <ArrowRight size={14} />
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
