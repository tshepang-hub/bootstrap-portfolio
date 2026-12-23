"use client";

import { motion, useReducedMotion, useSpring, useTransform, useVelocity } from "motion/react";
import type { MotionValue } from "motion/react";
import type { ReactNode } from "react";

type VelocityTiltProps = {
  scrollY: MotionValue<number>;
  children: ReactNode;
  className?: string;
};

export default function VelocityTilt({ scrollY, children, className = "" }: VelocityTiltProps) {
  const reduce = useReducedMotion();
  const velocity = useVelocity(scrollY);
  const tilt = useTransform(velocity, [-800, 0, 800], [10, 0, -10]);
  const rotate = useSpring(tilt, { stiffness: 280, damping: 18 });

  return (
    <motion.div
      className={className}
      style={{ rotate: reduce ? 0 : rotate, transformOrigin: "center center" }}
    >
      {children}
    </motion.div>
  );
}
