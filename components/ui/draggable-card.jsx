"use client";

// Adapted from Aceternity UI's draggable card for a horizontal mobile carousel.
import { motion, useReducedMotion } from "motion/react";

export function DraggableCardContainer({ children, className }) {
  return <div className={className}>{children}</div>;
}

export function DraggableCardBody({ children, className, direction, onSwipe }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className={className}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * 36, rotate: direction * 2 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * -36, rotate: direction * -2 }}
      transition={reduceMotion ? { duration: 0.12 } : { type: "spring", stiffness: 300, damping: 30 }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.25}
      dragMomentum={false}
      onDragEnd={(_, info) => {
        if (Math.abs(info.offset.x) > 55 || Math.abs(info.velocity.x) > 500) {
          onSwipe(info.offset.x < 0 ? 1 : -1);
        }
      }}
    >
      {children}
    </motion.article>
  );
}
