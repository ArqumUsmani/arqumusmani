"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/primitives/Button";
import { NAV_ITEMS } from "@/lib/nav";
import { SITE_CONFIG, SOCIAL_LINKS, bookingHref } from "@/lib/site-config";
import { DURATION, EASE_ENTER } from "@/lib/motion";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
};

export function MobileMenu({ open, onClose, triggerRef }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusables = dialogRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
    focusables?.[0]?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open, onClose, triggerRef]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0, clipPath: reduceMotion ? "inset(0)" : "circle(0% at 90% 4%)" }}
          animate={{ opacity: 1, clipPath: "circle(150% at 90% 4%)" }}
          exit={{ opacity: 0, clipPath: reduceMotion ? "inset(0)" : "circle(0% at 90% 4%)" }}
          transition={{ duration: reduceMotion ? 0 : 0.6, ease: EASE_ENTER }}
          className="pointer-events-auto fixed inset-0 z-[60] flex flex-col bg-paper md:hidden"
        >
          <div className="flex items-center justify-between px-[calc(1.5rem+1px)] pb-6 pt-[calc(1.5rem+1px)]">
            <span className="font-display text-body font-semibold">{SITE_CONFIG.name}</span>
            <button
              type="button"
              onClick={onClose}
              className="pill-12 pill-border grid place-items-center border-mist font-mono text-mono-label uppercase"
            >
              Close
            </button>
          </div>

          <nav aria-label="Primary" className="flex flex-1 flex-col justify-center gap-1 px-6">
            {NAV_ITEMS.map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : DURATION.section, delay: reduceMotion ? 0 : 0.1 + i * 0.06, ease: EASE_ENTER }}
              >
                <Link href={item.href} onClick={onClose} className="flex items-baseline gap-4 py-2 font-display text-[3rem] font-medium leading-none tracking-[-0.04em] text-ink">
                  <span className="font-mono text-mono-label text-ash">0{i + 1}</span>
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="space-y-6 px-6 pb-10">
            <Button href={bookingHref()} event="cta_book_call" size="lg" className="w-full" icon="arrow-up-right">
              Book a call
            </Button>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {SOCIAL_LINKS.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="font-mono text-mono-label uppercase text-ash">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
