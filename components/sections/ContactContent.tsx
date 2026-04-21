"use client";

import { useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef } from "react";
import { Send, Github, Linkedin, Mail, Twitter, CheckCircle, MapPin } from "lucide-react";

const socials = [
  {
    icon: Github,
    name: "GitHub",
    handle: "@krishna-yadav",
    href: "https://github.com/",
    bg: "rgba(255,255,255,0.05)",
    color: "#a0aec0",
  },
  {
    icon: Linkedin,
    name: "LinkedIn",
    handle: "/in/krishna-yadav",
    href: "https://linkedin.com/",
    bg: "rgba(10,102,194,0.12)",
    color: "#60a5fa",
  },
  {
    icon: Mail,
    name: "Email",
    handle: "krishna@example.com",
    href: "mailto:krishna@example.com",
    bg: "rgba(201,168,76,0.08)",
    color: "#c9a84c",
  },
  {
    icon: Twitter,
    name: "Twitter / X",
    handle: "@krishnayadav_ai",
    href: "https://twitter.com/",
    bg: "rgba(29,161,242,0.08)",
    color: "#38bdf8",
  },
];

export function ContactContent() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-14">
      {/* Form */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <p className="text-silver font-light leading-relaxed text-lg mb-8">
          I&apos;m open to exciting AI/ML roles, research collaborations,
          quant opportunities, and interesting startup conversations. If
          you&apos;re building something meaningful — I want to hear about it.
        </p>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <div>
                <label className="block text-[0.72rem] font-medium tracking-[0.1em] uppercase text-silver mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-3 rounded-xl text-[0.9rem] text-white placeholder-muted outline-none transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.09)",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "rgba(201,168,76,0.45)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(201,168,76,0.07)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
              </div>

              <div>
                <label className="block text-[0.72rem] font-medium tracking-[0.1em] uppercase text-silver mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 rounded-xl text-[0.9rem] text-white placeholder-muted outline-none transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.09)",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "rgba(201,168,76,0.45)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(201,168,76,0.07)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
              </div>

              <div>
                <label className="block text-[0.72rem] font-medium tracking-[0.1em] uppercase text-silver mb-2">
                  Message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project or opportunity..."
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl text-[0.9rem] text-white placeholder-muted outline-none transition-all duration-200 resize-none"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.09)",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "rgba(201,168,76,0.45)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(201,168,76,0.07)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm tracking-wider uppercase text-black transition-opacity"
                style={{
                  background: "linear-gradient(135deg, #c9a84c, #b8943d)",
                  opacity: loading ? 0.7 : 1,
                }}
              >
                {loading ? (
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="inline-block"
                  >
                    ◌
                  </motion.span>
                ) : (
                  <>
                    <Send size={15} /> Send Message
                  </>
                )}
              </motion.button>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10 px-6 rounded-2xl border"
              style={{
                background: "rgba(59,130,246,0.07)",
                borderColor: "rgba(59,130,246,0.2)",
              }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <CheckCircle size={48} className="mx-auto mb-4 text-blue-light" />
              </motion.div>
              <h3 className="font-display font-bold text-xl mb-2">
                Message Sent!
              </h3>
              <p className="text-silver text-[0.875rem]">
                I&apos;ll get back to you within 24 hours.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Social links */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        <p className="font-mono text-[0.72rem] tracking-[0.2em] uppercase text-gold mb-5">
          Connect
        </p>

        <div className="space-y-3 mb-8">
          {socials.map(({ icon: Icon, name, handle, href, bg, color }, i) => (
            <motion.a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.08 }}
              whileHover={{ x: 6 }}
              className="flex items-center gap-4 px-5 py-3.5 rounded-xl border border-white/[0.07] hover:border-white/[0.14] transition-all duration-300 group no-underline"
              style={{ background: "#13131f" }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: bg }}
              >
                <Icon size={18} style={{ color }} />
              </div>
              <div>
                <p className="text-[0.9rem] font-medium text-white">{name}</p>
                <p className="text-[0.78rem] text-muted">{handle}</p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Location */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.55 }}
          className="glass-card p-5 text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-1">
            <MapPin size={14} className="text-gold" />
            <span className="font-mono text-[0.68rem] tracking-[0.15em] uppercase text-muted">
              Based In
            </span>
          </div>
          <p className="font-semibold text-white text-lg">Telangana, India</p>
          <p className="text-[0.8rem] text-muted mt-1">
            Open to Remote · Open to Relocation
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
