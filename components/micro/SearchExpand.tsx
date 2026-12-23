"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Search, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  getProjectQuery,
  setProjectQuery,
  subscribeProjectQuery,
} from "@/lib/project-search";

export default function SearchExpand() {
  const reduce = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const query = useSyncExternalStore(subscribeProjectQuery, getProjectQuery, () => "");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
        requestAnimationFrame(() => inputRef.current?.focus());
      }
      if (event.key === "Escape") {
        setOpen(false);
        setProjectQuery("");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const expand = () => {
    setOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const collapse = () => {
    if (!query) setOpen(false);
  };

  const onChange = (value: string) => {
    setProjectQuery(value);
    if (value) {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex min-w-0 items-center">
      <motion.div
        className="flex max-w-[calc(100vw-12.5rem)] items-center overflow-hidden rounded-full glass"
        initial={false}
        animate={{ width: open ? 196 : 40 }}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 28 }}
      >
        <motion.button
          type="button"
          aria-label={open ? "Search projects" : "Open project search"}
          onClick={expand}
          layout={!reduce}
          className="flex h-10 w-10 shrink-0 items-center justify-center text-neutral-600 dark:text-neutral-300"
        >
          <Search className="h-4 w-4" />
        </motion.button>
        <motion.input
          ref={inputRef}
          type="search"
          value={query}
          aria-label="Search projects"
          placeholder="Search projects"
          onChange={(event) => onChange(event.target.value)}
          onBlur={collapse}
          tabIndex={open ? 0 : -1}
          initial={false}
          animate={{ opacity: open ? 1 : 0, width: open ? 132 : 0 }}
          className="h-10 min-w-0 bg-transparent pr-1 text-sm text-neutral-800 outline-none placeholder:text-neutral-400 dark:text-neutral-100"
        />
        {open && query ? (
          <button
            type="button"
            aria-label="Clear search"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              setProjectQuery("");
              inputRef.current?.focus();
            }}
            className="mr-2 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </motion.div>
    </div>
  );
}
