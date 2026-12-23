"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Eye, Mail } from "lucide-react";
import { profile } from "@/lib/profile";
import MagneticButton from "./micro/MagneticButton";

export default function Hero() {
  const [text, setText] = useState("");

  useEffect(() => {
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = profile.roles[phraseIndex];
      charIndex = deleting ? charIndex - 1 : charIndex + 1;
      setText(current.substring(0, charIndex));

      let speed = deleting ? 50 : 100;
      if (!deleting && charIndex === current.length) {
        speed = 2000;
        deleting = true;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % profile.roles.length;
        speed = 200;
      }
      timeout = setTimeout(tick, speed);
    };

    tick();
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-800" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-10 top-20 h-64 w-64 animate-float rounded-full bg-primary-200 opacity-20 mix-blend-multiply blur-xl filter dark:bg-primary-900 dark:mix-blend-screen" />
        <div
          className="absolute right-10 top-40 h-72 w-72 animate-float rounded-full bg-accent-200 opacity-20 mix-blend-multiply blur-xl filter dark:bg-accent-900 dark:mix-blend-screen"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-20 left-20 h-80 w-80 animate-float rounded-full bg-primary-300 opacity-20 mix-blend-multiply blur-xl filter dark:bg-primary-800 dark:mix-blend-screen"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 py-28 text-center sm:px-6 lg:px-8">
        <div className="glass-light mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-neutral-700 shadow-sm dark:text-neutral-300">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent-500" />
          </span>
          {profile.availability}
        </div>

        <h1 className="mb-5 font-heading text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl md:text-7xl">
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 bg-clip-text text-transparent dark:from-primary-400 dark:via-primary-300 dark:to-accent-400">
            {profile.firstName}
          </span>
        </h1>

        <div className="mb-6 flex h-9 items-center justify-center md:h-11">
          <span className="typing font-heading text-2xl font-medium tracking-tight text-neutral-600 dark:text-neutral-300 md:text-3xl">
            {text}
          </span>
        </div>

        <p className="mx-auto mb-10 max-w-xl text-balance text-base leading-relaxed text-neutral-500 dark:text-neutral-400 md:text-lg">
          {profile.tagline}
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <MagneticButton href="#projects" className="btn-primary w-full sm:w-auto">
            <Eye className="mr-2 h-5 w-5" />
            View My Work
          </MagneticButton>
          <MagneticButton href="#contact" className="btn-secondary w-full sm:w-auto">
            <Mail className="mr-2 h-5 w-5" />
            Get In Touch
          </MagneticButton>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-6 w-6 text-neutral-400" />
      </div>
    </section>
  );
}
