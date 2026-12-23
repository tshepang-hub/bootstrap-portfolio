"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import type { ReactNode } from "react";

type OriginMenuProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
};

export default function OriginMenu({ open, onClose, children }: OriginMenuProps) {
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 z-40 bg-black/30 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed right-3 top-3 z-50 w-[min(20rem,calc(100vw-1.5rem))] origin-top-right rounded-3xl border border-neutral-200 bg-white p-5 shadow-2xl dark:border-neutral-800 dark:bg-neutral-950 md:hidden"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.55 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.55 }}
            transition={{ duration: reduce ? 0.12 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top right" }}
            onKeyDown={(event) => event.key === "Escape" && onClose()}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-heading text-xl font-bold text-primary-600 dark:text-primary-400">
                Menu
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="rounded-lg p-2 hover:bg-neutral-200 dark:hover:bg-neutral-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
