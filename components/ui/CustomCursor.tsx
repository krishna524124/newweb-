"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show on non-touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    setIsVisible(true);
    document.body.style.cursor = "none";

    const moveCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleEnter = () => setIsHovering(true);
    const handleLeave = () => setIsHovering(false);

    window.addEventListener("mousemove", moveCursor);

    const interactives = document.querySelectorAll("a, button, [role='button']");
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", handleEnter);
      el.addEventListener("mouseleave", handleLeave);
    });

    const observer = new MutationObserver(() => {
      const updated = document.querySelectorAll("a, button, [role='button']");
      updated.forEach((el) => {
        el.addEventListener("mouseenter", handleEnter);
        el.addEventListener("mouseleave", handleLeave);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.body.style.cursor = "";
      observer.disconnect();
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          width: isHovering ? 18 : 10,
          height: isHovering ? 18 : 10,
          background: isHovering ? "#3b82f6" : "#c9a84c",
          marginLeft: isHovering ? -9 : -5,
          marginTop: isHovering ? -9 : -5,
          transition: "width 0.2s, height 0.2s, background 0.2s, margin 0.2s",
        }}
        animate={{ x: position.x, y: position.y }}
        transition={{ type: "tween", ease: "linear", duration: 0.05 }}
      />
      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border"
        style={{
          width: isHovering ? 48 : 34,
          height: isHovering ? 48 : 34,
          borderColor: isHovering ? "rgba(59,130,246,0.3)" : "rgba(201,168,76,0.4)",
          marginLeft: isHovering ? -24 : -17,
          marginTop: isHovering ? -24 : -17,
          transition: "width 0.3s, height 0.3s, border-color 0.3s, margin 0.3s",
        }}
        animate={{ x: position.x, y: position.y }}
        transition={{ type: "tween", ease: "linear", duration: 0.1 }}
      />
    </>
  );
}
