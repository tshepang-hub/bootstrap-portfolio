"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type SkeletonHandoffProps = {
  loading: boolean;
  children: ReactNode;
};

export default function SkeletonHandoff({ loading, children }: SkeletonHandoffProps) {
  const reduce = useReducedMotion();

  return (
    <div className="relative min-h-[3.25rem]" aria-busy={loading}>
      <AnimatePresence mode="wait" initial={false}>
        {loading ? (
          <motion.div
            key="skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-2 py-1"
          >
            <div className="skeleton-shimmer h-3 w-5/6 rounded-full" />
            <div className="skeleton-shimmer h-3 w-2/3 rounded-full" />
            <div className="skeleton-shimmer h-3 w-1/2 rounded-full" />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 100% 0 0)" }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, clipPath: "inset(0 0% 0 0)" }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
