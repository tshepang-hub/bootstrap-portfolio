"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export default function ToggleSquash() {
  const reduce = useReducedMotion();
  const [dark, setDark] = useState(false);
  const [ready, setReady] = useState(false);
  const [squashKey, setSquashKey] = useState(0);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    setReady(true);
  }, []);

  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
    setSquashKey((value) => value + 1);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={toggle}
      className={`relative flex h-9 w-[3.75rem] shrink-0 items-center rounded-full p-1 transition-colors ${
        dark ? "bg-primary-600" : "bg-neutral-300 dark:bg-neutral-700"
      }`}
    >
      <motion.span
        className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-neutral-800 shadow-md"
        initial={false}
        animate={
          ready && squashKey > 0 && !reduce
            ? {
                x: dark ? 24 : 0,
                scaleX: [1, 1.35, 1],
                scaleY: [1, 0.78, 1],
              }
            : { x: dark ? 24 : 0, scaleX: 1, scaleY: 1 }
        }
        transition={
          reduce
            ? { duration: 0 }
            : {
                x: { type: "spring", stiffness: 520, damping: 32 },
                scaleX: { duration: 0.32, times: [0, 0.45, 1] },
                scaleY: { duration: 0.32, times: [0, 0.45, 1] },
              }
        }
      >
        {dark ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
      </motion.span>
    </button>
  );
}
