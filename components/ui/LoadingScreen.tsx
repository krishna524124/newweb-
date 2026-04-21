"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  const [done, setDone] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const t = setTimeout(() => setDone(true), 2200);
    return () => clearTimeout(t);
  }, []);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9990] flex flex-col items-center justify-center gap-6"
          style={{ background: "#050507" }}
        >
          {/* Logo */}
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="font-display text-5xl font-black gradient-accent"
          >
            KY
          </motion.div>

          {/* Bar */}
          <div className="w-48 h-[2px] rounded-full overflow-hidden bg-white/[0.06]">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              className="h-full rounded-full"
              style={{
                background: "linear-gradient(90deg, #c9a84c, #3b82f6)",
              }}
            />
          </div>

          {/* Label */}
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-muted">
            Loading portfolio...
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
