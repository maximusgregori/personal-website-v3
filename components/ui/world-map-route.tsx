"use client";

import { motion, useReducedMotion } from "motion/react";

export function WorldMapRoute({ d }: { d: string }) {
  const reduce = useReducedMotion();

  return (
    <motion.path
      d={d}
      fill="none"
      strokeWidth={0.4}
      strokeLinejoin="round"
      className="stroke-primary"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: reduce ? 0 : 3.5, ease: "easeInOut" }}
    />
  );
}
