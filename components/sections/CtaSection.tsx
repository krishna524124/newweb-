"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Rocket } from "lucide-react";

export function CtaSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto rounded-3xl relative overflow-hidden text-center p-12 md:p-16"
        style={{
          background:
            "linear-gradient(135deg, rgba(201,168,76,0.08) 0%, rgba(59,130,246,0.06) 100%)",
          border: "1px solid rgba(201,168,76,0.2)",
        }}
      >
        {/* Glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(201,168,76,0.08), transparent)",
          }}
        />

        <div className="relative z-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6"
            style={{ background: "rgba(201,168,76,0.12)", border: "1px solid rgba(201,168,76,0.25)" }}>
            <Rocket size={24} color="#c9a84c" />
          </div>

          <h2
            className="font-display font-black mb-4"
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              letterSpacing: "-0.03em",
            }}
          >
            <span className="text-white">Ready to Build </span>
            <span className="gradient-accent">Something Great?</span>
          </h2>

          <p className="text-silver font-light leading-relaxed mb-8 max-w-lg mx-auto">
            I&apos;m open to exciting AI/ML roles, research collaborations,
            quant opportunities, and interesting startup conversations.
          </p>

          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm tracking-wider uppercase text-black"
                style={{ background: "linear-gradient(135deg, #c9a84c, #b8943d)" }}
              >
                Get In Touch <ArrowRight size={15} />
              </motion.button>
            </Link>
            <Link href="/projects">
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-medium text-sm tracking-wider uppercase text-white border border-white/15 hover:border-white/30 transition-colors"
              >
                View Projects
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
