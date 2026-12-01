"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/primitives/Button";
import { NAV_ITEMS } from "@/lib/nav";
import { bookingHref } from "@/lib/site-config";
import { cn } from "@/lib/cn";

const CONDENSE_AT = 120;

/**
 * Floating pill nav. At the top of the page it spans the container; once
 * scrolled it tightens into a compact centred pill, and the "Book a call"
 * CTA stays in reach for the whole visit.
 */
export function Header() {
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  // On the home page the hero carries its own CTAs, so the nav's waits until you scroll.
  const pathname = usePathname();
  const showCta = condensed || pathname !== "/";

  useEffect(() => {
    let raf = 0;
    function onScroll() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setCondensed(window.scrollY > CONDENSE_AT));
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 md:px-6 md:pt-6">
      <motion.div
        layout={!reduceMotion}
        transition={{ type: "spring", stiffness: 260, damping: 32 }}
        className={cn(
          // Nested pills stay concentric: the 48px control on the right gets the
          // same 8px gap on top, bottom and end; the bar is 48 + 16 + 2 = 66px,
          // so the 32px logo sits concentric at (66 - 32) / 2 - 1 = 16px.
          "pointer-events-auto flex items-center justify-between gap-6 rounded-full border-[1px] p-2 pl-4",
          "transition-[background-color,border-color,box-shadow] duration-500",
          condensed
            ? "w-auto border-mist bg-paper/75 shadow-[0_10px_40px_-16px_rgb(17_17_17/0.25)] backdrop-blur-xl reduce-transparency:bg-paper reduce-transparency:backdrop-blur-none"
            : "w-full max-w-[calc(var(--container-page)-2rem)] border-transparent bg-transparent",
        )}
      >
        <Link
          href="/"
          aria-label="Arqum Usmani — home"
          className="group flex items-center gap-2 font-display text-body font-semibold tracking-[-0.01em] text-ink"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-[13px] font-bold text-paper transition-colors duration-300 group-hover:bg-signal">
            AU
          </span>
          <span className={cn("transition-opacity duration-300", condensed && "md:hidden")}>Arqum Usmani</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="pill-8 inline-flex items-center font-mono text-mono-label uppercase text-graphite transition-colors duration-200 hover:bg-fog hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={cn("hidden transition-opacity duration-300 md:block", showCta ? "opacity-100" : "pointer-events-none opacity-0")} inert={!showCta}>
          <Button href={bookingHref()} event="cta_book_call" icon="arrow-up-right">
            Book a call
          </Button>
        </div>

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          className="pill-12 grid place-items-center bg-ink font-mono text-mono-label uppercase text-paper md:hidden"
        >
          Menu
        </button>
      </motion.div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} triggerRef={triggerRef} />
    </header>
  );
}
