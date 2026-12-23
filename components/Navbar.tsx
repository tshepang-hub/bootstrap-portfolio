"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { profile } from "@/lib/profile";
import OriginMenu from "./micro/OriginMenu";
import SearchExpand from "./micro/SearchExpand";
import TabPill from "./micro/TabPill";
import ToggleSquash from "./micro/ToggleSquash";

const navItems = [
  { id: "home", href: "#home", label: "Home" },
  { id: "about", href: "#about", label: "About" },
  { id: "skills", href: "#skills", label: "Skills" },
  { id: "projects", href: "#projects", label: "Projects" },
  { id: "contact", href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "glass-light" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          <a
            href="#home"
            className="font-heading text-2xl font-bold text-primary-600 dark:text-primary-400"
          >
            {profile.initials}
          </a>

          <TabPill items={navItems} activeId={activeSection} />

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <SearchExpand />
            <ToggleSquash />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="rounded-lg p-2 glass transition-all duration-200 hover:glass-light md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <OriginMenu open={menuOpen} onClose={() => setMenuOpen(false)}>
        <div className="space-y-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="mobile-nav-link"
            >
              {item.label}
            </a>
          ))}
        </div>
      </OriginMenu>
    </nav>
  );
}
