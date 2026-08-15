"use client";

import { motion, useReducedMotion } from "motion/react";

export function Entrance({
  children,
  className,
  delay = 0,
  mode = "rise",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  mode?: "rise" | "scale";
}) {
  const reduce = useReducedMotion();
  const initial = mode === "scale"
    ? { opacity: 0, y: 18, scale: 0.975 }
    : { opacity: 0, y: 18 };

  return (
    <motion.div
      className={className}
      initial={reduce ? false : initial}
      animate={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: mode === "scale" ? 1.05 : 0.72, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
