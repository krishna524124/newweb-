"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function QuoteSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8 font-display font-black text-[8rem] leading-none pointer-events-none select-none"
            style={{
              background: "linear-gradient(135deg, #c9a84c, #3b82f6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              opacity: 0.18,
            }}
          >
            &ldquo;
          </div>

          <blockquote
            className="font-display font-semibold italic leading-relaxed text-white/90 relative z-10"
            style={{ fontSize: "clamp(1.3rem, 3vw, 2rem)" }}
          >
            The intersection of physics, data, and intelligence is where the
            next generation of breakthroughs will emerge.
          </blockquote>

          <div className="mt-6 flex items-center justify-center gap-3">
            <span
              className="h-px w-12"
              style={{ background: "linear-gradient(90deg, transparent, #c9a84c)" }}
            />
            <span className="font-mono text-xs tracking-[0.15em] uppercase text-gold">
              Krishna Yadav
            </span>
            <span
              className="h-px w-12"
              style={{ background: "linear-gradient(90deg, #c9a84c, transparent)" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
