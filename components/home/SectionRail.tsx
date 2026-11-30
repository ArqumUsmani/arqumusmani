"use client";

import { useEffect, useState } from "react";
import { SECTIONS } from "@/lib/nav";
import { cn } from "@/lib/cn";

/**
 * Fixed right-edge progress rail (desktop): where you are, how much is
 * left, and a one-click jump to any section. Hidden over the hero.
 */
export function SectionRail() {
  const [active, setActive] = useState<string>("top");

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Page sections"
      className={cn(
        "fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 transition-opacity duration-500 xl:block",
        active === "top" || active === "work" ? "pointer-events-none opacity-0" : "opacity-100",
      )}
    >
      <ul className="flex flex-col items-end gap-3">
        {SECTIONS.map((section) => {
          const isActive = section.id === active;
          return (
            <li key={section.id}>
              <a href={`#${section.id}`} aria-current={isActive ? "true" : undefined} className="group flex items-center gap-3">
                <span
                  className={cn(
                    "font-mono text-[10px] uppercase tracking-[0.1em] transition-all duration-300",
                    isActive ? "text-ink" : "text-ash", "translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100",
                  )}
                >
                  {section.label}
                </span>
                <span className={cn("block h-[1.5px] transition-all duration-500", isActive ? "w-8 bg-signal" : "w-4 bg-ash group-hover:w-6")} />
              </a>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-right font-mono text-[10px] uppercase tracking-[0.1em] text-ash">
        <kbd className="rounded border-[1.5px] border-mist px-1.5 py-0.5">⌘K</kbd>
      </p>
    </nav>
  );
}
