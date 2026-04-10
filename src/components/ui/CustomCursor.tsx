"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Custom magnetic cursor with trail effect
 * Replaces default browser cursor for premium feel
 */
export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const isHovering = useRef(false);

  // Smooth spring physics for follower dot
  const springX = useSpring(cursorX, { stiffness: 300, damping: 28 });
  const springY = useSpring(cursorY, { stiffness: 300, damping: 28 });

  // Slower spring for outer ring
  const ringX = useSpring(cursorX, { stiffness: 100, damping: 20 });
  const ringY = useSpring(cursorY, { stiffness: 100, damping: 20 });

  const dotSize = useMotionValue(8);
  const ringSize = useMotionValue(40);
  const ringOpacity = useMotionValue(0.4);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseEnterLink = () => {
      dotSize.set(0);
      ringSize.set(60);
      ringOpacity.set(0.8);
      isHovering.current = true;
    };

    const handleMouseLeaveLink = () => {
      dotSize.set(8);
      ringSize.set(40);
      ringOpacity.set(0.4);
      isHovering.current = false;
    };

    document.addEventListener("mousemove", handleMouseMove);

    // Add hover detection for interactive elements
    const interactiveEls = document.querySelectorAll(
      "a, button, [role='button'], input, textarea"
    );

    const observer = new MutationObserver(() => {
      document
        .querySelectorAll("a, button, [role='button'], input, textarea")
        .forEach((el) => {
          el.addEventListener("mouseenter", handleMouseEnterLink);
          el.addEventListener("mouseleave", handleMouseLeaveLink);
        });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    interactiveEls.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnterLink);
      el.addEventListener("mouseleave", handleMouseLeaveLink);
    });

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      observer.disconnect();
      interactiveEls.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnterLink);
        el.removeEventListener("mouseleave", handleMouseLeaveLink);
      });
    };
  }, [cursorX, cursorY, dotSize, ringSize, ringOpacity]);

  return (
    <>
      {/* Inner dot — follows cursor precisely */}
      <motion.div
        className="cursor-dot pointer-events-none fixed z-[99999] rounded-full"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          width: dotSize,
          height: dotSize,
          backgroundColor: "#d4af37",
        }}
      />

      {/* Outer ring — lags behind for smooth feel */}
      <motion.div
        className="cursor-dot pointer-events-none fixed z-[99998] rounded-full border"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: ringSize,
          height: ringSize,
          borderColor: "rgba(212,175,55,0.5)",
          opacity: ringOpacity,
        }}
      />
    </>
  );
}
