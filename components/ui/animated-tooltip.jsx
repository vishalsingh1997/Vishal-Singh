"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

// Adapted from Aceternity UI's Animated Tooltip for a focusable, non-avatar trigger.
// https://ui.aceternity.com/components/animated-tooltip
export function AnimatedTooltip({ children, label, className = "" }) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const rotate = useSpring(useTransform(pointerX, [-27, 27], [-4, 4]), { stiffness: 100, damping: 15 });
  const translateX = useSpring(useTransform(pointerX, [-27, 27], [-4, 4]), { stiffness: 100, damping: 15 });

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(Math.max(-27, Math.min(27, event.clientX - bounds.left - bounds.width / 2)));
  };

  return (
    <span
      className={className}
      onPointerEnter={(event) => { if (event.pointerType !== "touch") setHovered(true); }}
      onPointerLeave={() => { setHovered(false); pointerX.set(0); }}
      onPointerMove={handlePointerMove}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onKeyDown={(event) => { if (event.key === "Escape") { setFocused(false); setHovered(false); } }}
    >
      <AnimatePresence>
        {(hovered || focused) && (
          <span className="animated-tooltip-position" aria-hidden="true">
            <motion.span
              className="animated-tooltip-bubble"
              initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.85 }}
              transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 18 }}
              style={reduceMotion ? undefined : { x: translateX, rotate }}
            >
              {label}
            </motion.span>
          </span>
        )}
      </AnimatePresence>
      {children}
    </span>
  );
}
