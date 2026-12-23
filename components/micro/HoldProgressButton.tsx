"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Send } from "lucide-react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";

type HoldProgressButtonProps = {
  disabled?: boolean;
  busy: boolean;
  progress: number | null;
  done: boolean;
  onConfirm: () => void;
};

export default function HoldProgressButton({
  disabled,
  busy,
  progress,
  done,
  onConfirm,
}: HoldProgressButtonProps) {
  const reduce = useReducedMotion();
  const hold = useMotionValue(0);
  const holding = useRef(false);
  const [hint, setHint] = useState("Hold to send");

  const startHold = () => {
    if (disabled || busy || done) return;
    holding.current = true;
    setHint("Keep holding…");
    animate(hold, 1, {
      duration: reduce ? 0.01 : 1.15,
      ease: "linear",
      onComplete: () => {
        if (!holding.current) return;
        holding.current = false;
        hold.set(0);
        setHint("Hold to send");
        onConfirm();
      },
    });
  };

  const cancelHold = () => {
    if (!holding.current) return;
    holding.current = false;
    setHint("Hold to send");
    animate(hold, 0, { duration: reduce ? 0 : 0.22, ease: "easeOut" });
  };

  useEffect(() => {
    return () => {
      holding.current = false;
    };
  }, []);

  const showBar = busy && progress !== null;
  const isKey = (key: string) => key === " " || key === "Enter";

  return (
    <div className="flex h-14 w-full items-center">
      <motion.button
        type="button"
        disabled={disabled || busy}
        aria-disabled={disabled || busy}
        aria-label={showBar ? `Sending ${Math.round(progress ?? 0)}%` : hint}
        onPointerDown={(event) => event.button === 0 && startHold()}
        onPointerUp={cancelHold}
        onPointerLeave={cancelHold}
        onPointerCancel={cancelHold}
        onBlur={cancelHold}
        onKeyDown={(event) => {
          if (!isKey(event.key)) return;
          event.preventDefault();
          if (!event.repeat) startHold();
        }}
        onKeyUp={(event) => isKey(event.key) && cancelHold()}
        initial={false}
        animate={{
          height: showBar ? 10 : 52,
          borderRadius: 999,
        }}
        transition={{ type: "spring", stiffness: 280, damping: 26 }}
        className="relative w-full touch-none select-none overflow-hidden bg-primary-600 text-white shadow-lg shadow-primary-600/25 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {!showBar && (
          <motion.span
            aria-hidden
            className="absolute inset-0 origin-left bg-primary-800"
            style={{ scaleX: hold }}
          />
        )}
        {showBar && (
          <motion.span
            aria-hidden
            className="absolute inset-0 origin-left bg-accent-500"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: (progress ?? 0) / 100 }}
          />
        )}
        {!showBar && (
          <span className="relative inline-flex items-center justify-center gap-2 font-semibold">
            {done ? (
              <>
                <Check className="h-5 w-5" />
                Sent
              </>
            ) : (
              <>
                <Send className="h-5 w-5" />
                {hint}
              </>
            )}
          </span>
        )}
      </motion.button>
    </div>
  );
}
