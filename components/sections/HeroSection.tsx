"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Download, Zap } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const stats = [
  { target: 15, suffix: "+", label: "Projects Built" },
  { target: 8, suffix: "+", label: "AI Models" },
  { target: 3, suffix: "", label: "Domains" },
  { target: 100, suffix: "%", label: "Committed" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)",
        }}
      />

      {/* Glow orbs */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          top: "-120px",
          left: "-80px",
          background: "radial-gradient(circle, rgba(201,168,76,0.13) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[450px] h-[450px] rounded-full pointer-events-none"
        style={{
          bottom: "-100px",
          right: "-60px",
          background: "radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative z-10 text-center max-w-5xl px-6 py-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 border border-gold/40 px-5 py-2 rounded-full mb-8"
        >
          <motion.span
            animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-gold block"
          />
          <span className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-gold">
            Available for opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mb-6"
        >
          <h1
            className="font-display font-black leading-[0.95] block"
            style={{
              fontSize: "clamp(4rem, 11vw, 9rem)",
              letterSpacing: "-0.04em",
            }}
          >
            <span className="gradient-white block">Krishna</span>
            <span className="gradient-gold block">Yadav</span>
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-silver font-light leading-relaxed mx-auto mb-10"
          style={{
            fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
            maxWidth: "580px",
          }}
        >
          Physics Graduate · Data Science & AI Innovator
          <br />
          Building tomorrow&apos;s intelligent systems, today.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex items-center justify-center gap-3 flex-wrap mb-16"
        >
          <Link href="/projects">
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm tracking-wider uppercase text-black"
              style={{
                background: "linear-gradient(135deg, #c9a84c, #b8943d)",
                boxShadow: "0 0 0 0 rgba(201,168,76,0)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 20px 40px rgba(201,168,76,0.3)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 0 0 0 rgba(201,168,76,0)";
              }}
            >
              View Projects <ArrowRight size={15} />
            </motion.button>
          </Link>
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-medium text-sm tracking-wider uppercase text-white border border-white/15 hover:border-blue/60 hover:text-blue-light transition-colors duration-300"
            >
              <Zap size={14} /> Get In Touch
            </motion.button>
          </Link>
          <Link href="/resume">
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-medium text-sm tracking-wider uppercase text-white border border-white/15 hover:border-white/30 transition-colors duration-300"
            >
              <Download size={14} /> Resume
            </motion.button>
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 max-w-2xl mx-auto"
        >
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="font-display font-black gradient-accent mb-1"
                style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
              >
                <AnimatedCounter target={s.target} suffix={s.suffix} />
              </div>
              <p className="font-mono text-[0.65rem] tracking-[0.12em] uppercase text-muted">
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-[1px] h-12 bg-gradient-to-b from-transparent via-gold/60 to-transparent"
        />
        <span className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-muted/60">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
