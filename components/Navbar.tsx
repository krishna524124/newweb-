"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [eggClicks, setEggClicks] = useState(0);
  const [easterEgg, setEasterEgg] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [menuOpen]);

  const handleLogoClick = () => {
    const next = eggClicks + 1;
    setEggClicks(next);
    if (next >= 3) {
      setEggClicks(0);
      setEasterEgg(true);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 px-6 md:px-10 flex items-center justify-between transition-all duration-400",
          scrolled
            ? "py-3 bg-black/85 backdrop-blur-xl border-b border-white/[0.07]"
            : "py-5"
        )}
      >
        {/* Logo */}
        <Link href="/" onClick={handleLogoClick}>
          <span
            className="font-display text-2xl font-black gradient-gold leading-none select-none"
            style={{ letterSpacing: "-0.02em" }}
          >
            KY
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "text-xs font-medium tracking-[0.08em] uppercase transition-colors duration-200 relative group",
                  pathname === link.href
                    ? "text-white"
                    : "text-silver hover:text-white"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-px bg-gradient-to-r from-gold to-transparent transition-all duration-300",
                    pathname === link.href
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  )}
                />
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase px-5 py-2.5 rounded-full border border-gold/40 text-gold hover:bg-gold/10 transition-all duration-200"
          >
            Hire Me
          </Link>
          <button
            className="md:hidden p-2 text-silver hover:text-white transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black/97 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "font-display text-4xl font-bold transition-colors",
                    pathname === link.href ? "gradient-accent" : "text-white/80 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-4"
            >
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase px-8 py-3 rounded-full bg-gradient-to-r from-gold to-amber-400 text-black"
              >
                Hire Me
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Easter Egg Modal */}
      <AnimatePresence>
        {easterEgg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/97 flex flex-col items-center justify-center gap-6 px-6"
            onClick={() => setEasterEgg(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", damping: 15 }}
              className="text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="font-display text-5xl md:text-7xl font-black gradient-accent mb-6">
                You found it! 🥚
              </div>
              <p className="text-silver text-lg max-w-md mx-auto leading-relaxed mb-2">
                "The best way to predict the future is to invent it."
              </p>
              <p className="text-muted text-sm mb-8">— Alan Kay</p>
              <p className="text-silver/60 text-sm mb-8">
                Thanks for exploring. Keep building, keep shipping. 🚀
              </p>
              <button
                onClick={() => setEasterEgg(false)}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-gold to-amber-400 text-black font-bold text-sm tracking-wider uppercase"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
