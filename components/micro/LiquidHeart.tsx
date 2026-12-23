"use client";

import { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const HEART =
  "M50 88C20 66 6 50 6 31C6 17 17 8 29 8c9 0 17 5 21 13C54 13 62 8 71 8c12 0 23 9 23 23c0 19-14 35-44 57Z";

export default function LiquidHeart() {
  const clip = useId();
  const reduce = useReducedMotion();
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    setLiked(localStorage.getItem("portfolio-liked") === "true");
  }, []);

  const toggle = () => {
    const next = !liked;
    setLiked(next);
    localStorage.setItem("portfolio-liked", String(next));
  };

  return (
    <button
      type="button"
      aria-label={liked ? "Unlike this portfolio" : "Like this portfolio"}
      aria-pressed={liked}
      onClick={toggle}
      className="inline-flex align-middle"
    >
      <svg viewBox="0 0 100 100" className="h-5 w-5" aria-hidden>
        <clipPath id={clip}>
          <path d={HEART} />
        </clipPath>
        <g clipPath={`url(#${clip})`}>
          <motion.g
            initial={false}
            animate={{ y: liked ? -8 : 100 }}
            transition={
              reduce
                ? { duration: 0 }
                : { type: "spring", bounce: 0.38, duration: 1.05 }
            }
          >
            <motion.path
              d="M0 14q12.5-10 25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0V120H0Z"
              fill="#ef4444"
              animate={reduce ? { x: 0 } : { x: [0, -100] }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { repeat: Infinity, duration: 2.1, ease: "linear" }
              }
            />
          </motion.g>
        </g>
        <path d={HEART} fill="none" stroke="currentColor" strokeWidth="6" className="text-red-400" />
      </svg>
    </button>
  );
}
