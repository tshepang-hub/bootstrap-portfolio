"use client";

import { motion, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
};

export default function MagneticButton({
  children,
  className = "",
  href,
  type = "button",
  disabled,
  ariaLabel,
  onClick,
}: MagneticButtonProps) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 220, damping: 16 });
  const y = useSpring(0, { stiffness: 220, damping: 16 });
  const labelX = useSpring(0, { stiffness: 180, damping: 14 });
  const labelY = useSpring(0, { stiffness: 180, damping: 14 });

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== "mouse" || disabled) return;
    const box = event.currentTarget.getBoundingClientRect();
    const dx = event.clientX - box.left - box.width / 2;
    const dy = event.clientY - box.top - box.height / 2;
    x.set(dx * 0.28);
    y.set(dy * 0.28);
    labelX.set(dx * 0.42);
    labelY.set(dy * 0.42);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
    labelX.set(0);
    labelY.set(0);
  };

  const inner = (
    <motion.span className="inline-flex items-center justify-center" style={{ x: labelX, y: labelY }}>
      {children}
    </motion.span>
  );

  return (
    <div
      onPointerMove={move}
      onPointerLeave={reset}
      className="inline-flex w-full sm:w-auto"
    >
      {href ? (
        <motion.a
          href={href}
          aria-label={ariaLabel}
          className={className}
          style={{ x, y }}
        >
          {inner}
        </motion.a>
      ) : (
        <motion.button
          type={type}
          disabled={disabled}
          aria-label={ariaLabel}
          onClick={onClick}
          className={className}
          style={{ x, y }}
        >
          {inner}
        </motion.button>
      )}
    </div>
  );
}
