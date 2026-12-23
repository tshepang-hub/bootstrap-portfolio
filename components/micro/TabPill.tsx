"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";

type TabItem = {
  id: string;
  href: string;
  label: string;
};

type TabPillProps = {
  items: TabItem[];
  activeId: string;
};

export default function TabPill({ items, activeId }: TabPillProps) {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const prev = useRef({ left: 0, right: 0 });
  const [ready, setReady] = useState(false);

  const left = useSpring(0, { stiffness: 380, damping: 32 });
  const right = useSpring(0, { stiffness: 380, damping: 32 });

  useEffect(() => {
    const measure = () => {
      const list = listRef.current;
      const active = itemRefs.current[activeId];
      if (!list || !active) return;

      const listBox = list.getBoundingClientRect();
      const itemBox = active.getBoundingClientRect();
      const nextLeft = itemBox.left - listBox.left;
      const nextRight = listBox.right - itemBox.right;
      const goingRight = nextLeft >= prev.current.left;

      if (reduce) {
        left.jump(nextLeft);
        right.jump(nextRight);
      } else if (!ready) {
        left.jump(nextLeft);
        right.jump(nextRight);
      } else if (goingRight) {
        right.set(nextRight);
        window.setTimeout(() => left.set(nextLeft), 70);
      } else {
        left.set(nextLeft);
        window.setTimeout(() => right.set(nextRight), 70);
      }

      prev.current = { left: nextLeft, right: nextRight };
      setReady(true);
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeId, left, ready, reduce, right]);

  return (
    <div ref={listRef} className="relative hidden items-center md:flex">
      <motion.span
        aria-hidden
        className="absolute inset-y-1 rounded-full bg-primary-600/15 dark:bg-primary-400/20"
        style={{ left, right, opacity: ready ? 1 : 0 }}
      />
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <a
            key={item.id}
            href={item.href}
            ref={(node) => {
              itemRefs.current[item.id] = node;
            }}
            className={`relative z-10 px-3.5 py-1.5 text-sm font-medium transition-colors ${
              active
                ? "text-primary-700 dark:text-primary-300"
                : "text-neutral-600 hover:text-primary-600 dark:text-neutral-300 dark:hover:text-primary-400"
            }`}
          >
            {item.label}
          </a>
        );
      })}
    </div>
  );
}
