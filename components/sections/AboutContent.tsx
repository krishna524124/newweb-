"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { timeline } from "@/lib/utils";

const badges = [
  { label: "Physics Graduate", variant: "gold" },
  { label: "AI Engineer", variant: "blue" },
  { label: "Quant Researcher", variant: "silver" },
  { label: "Future Founder", variant: "silver" },
  { label: "Hardware Hacker", variant: "gold" },
  { label: "ML Practitioner", variant: "blue" },
];

export function AboutContent() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      {/* Left: Bio */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="glass-card p-8"
      >
        <div className="space-y-5 text-silver font-light leading-relaxed text-[1.02rem]">
          <p>
            I&apos;m <strong className="text-white font-semibold">Krishna Yadav</strong> — a
            physics graduate turned AI engineer, driven by an obsession with
            understanding complex systems and building intelligent solutions from
            first principles.
          </p>
          <p>
            My journey began in the lecture halls of physics, where I learned
            that{" "}
            <strong className="text-white font-semibold">
              everything reduces to elegant equations
            </strong>
            . That same lens now shapes how I approach data, machine learning,
            and system design.
          </p>
          <p>
            From studying electromagnetic fields to training neural networks —
            the transition felt natural. Both demand mathematical intuition,
            pattern recognition, and a willingness to sit with hard problems
            until they yield.
          </p>
          <p>
            Today I operate at the{" "}
            <strong className="text-white font-semibold">
              intersection of AI research, quantitative finance, and embedded
              hardware
            </strong>
            . I&apos;m building toward founding a deep-tech startup that fuses
            intelligent systems with physical-world interfaces.
          </p>
          <p>
            When I&apos;m not training models, I&apos;m reading research papers,
            building with ESP32 boards, or thinking about how AI will reshape
            finance and science over the next decade.
          </p>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mt-7">
          {badges.map((b) => (
            <span
              key={b.label}
              className="px-3 py-1 rounded-full text-xs font-medium border"
              style={
                b.variant === "gold"
                  ? {
                      borderColor: "rgba(201,168,76,0.35)",
                      color: "#c9a84c",
                      background: "rgba(201,168,76,0.07)",
                    }
                  : b.variant === "blue"
                  ? {
                      borderColor: "rgba(96,165,250,0.35)",
                      color: "#60a5fa",
                      background: "rgba(96,165,250,0.07)",
                    }
                  : {
                      borderColor: "rgba(255,255,255,0.12)",
                      color: "#a0aec0",
                      background: "rgba(255,255,255,0.04)",
                    }
              }
            >
              {b.label}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Right: Timeline */}
      <div>
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-gold mb-6">
          Timeline
        </p>
        <div className="relative pl-7">
          {/* Line */}
          <div
            className="absolute left-0 top-0 bottom-0 w-px"
            style={{
              background:
                "linear-gradient(180deg, #c9a84c 0%, #3b82f6 60%, transparent 100%)",
            }}
          />

          {timeline.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className="relative mb-8 last:mb-0"
            >
              {/* Dot */}
              <div
                className="absolute -left-[1.6rem] top-1 w-2 h-2 rounded-full border-2"
                style={{
                  background: "#050507",
                  borderColor: "#c9a84c",
                }}
              />

              <div className="font-mono text-[0.7rem] tracking-[0.1em] uppercase text-gold mb-1">
                {item.year}
              </div>
              <h3 className="font-semibold text-white text-[0.95rem] mb-1">
                {item.title}
              </h3>
              <p className="text-[0.83rem] text-silver leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
