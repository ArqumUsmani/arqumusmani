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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:px-6 md:pt-5">
      <motion.div
        layout={!reduceMotion}
        transition={{ type: "spring", stiffness: 260, damping: 32 }}
        className={cn(
          // Nested pills stay concentric: the right-hand control gets the same
          // 6px gap on top, bottom and end, and the left padding equals the
          // logo's vertical gap ((44|48 + 12 - 32) / 2), so both ends nest.
          "pointer-events-auto flex items-center justify-between gap-6 rounded-full border-[1.5px] p-1.5 pl-3 md:pl-3.5",
          "transition-[background-color,border-color,box-shadow] duration-500",
          condensed
            ? "w-auto border-mist bg-paper/75 shadow-[0_10px_40px_-16px_rgb(17_17_17/0.25)] backdrop-blur-xl reduce-transparency:bg-paper reduce-transparency:backdrop-blur-none"
            : "w-full max-w-[calc(var(--container-page)-2rem)] border-transparent bg-transparent",
        )}
      >
        <Link
          href="/"
          aria-label="Arqum Usmani — home"
          className="group flex items-center gap-3 font-display text-body font-semibold tracking-[-0.01em] text-ink"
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
              className="rounded-full px-4 py-2 font-mono text-mono-label uppercase text-graphite transition-colors duration-200 hover:bg-fog hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={cn("hidden transition-opacity duration-300 md:block", showCta ? "opacity-100" : "pointer-events-none opacity-0")} inert={!showCta}>
          <Button href={bookingHref()} event="cta_book_call" icon="arrow-up-right" className="h-12! px-5!">
            Book a call
          </Button>
        </div>

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          className="grid h-11 place-items-center rounded-full bg-ink px-4 font-mono text-mono-label uppercase text-paper md:hidden"
        >
          Menu
        </button>
      </motion.div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} triggerRef={triggerRef} />
    </header>
  );
}
