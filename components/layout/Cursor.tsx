"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * Contextual custom cursor: a small accent dot that trails the pointer and
 * grows into a labelled disc over anything marked `data-cursor`:
 *   data-cursor="hover"         → grows slightly (links, buttons)
 *   data-cursor="View" / "Drag" → shows that label
 * Desktop + fine pointer + motion allowed only; everywhere else the native
 * cursor is untouched.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(true);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-custom-cursor");

    let lastX = -1;
    let lastY = -1;

    function resolve(el: Element | null) {
      const target = (el as HTMLElement | null)?.closest<HTMLElement>("[data-cursor], a, button, [role='button'], input, textarea, select, label");
      const value = target?.dataset.cursor;
      if (value && value !== "hover") {
        setLabel(value);
        setHovering(true);
      } else {
        setLabel(null);
        setHovering(Boolean(target));
      }
    }

    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      lastX = e.clientX;
      lastY = e.clientY;
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
      resolve(e.target as Element);
    }

    // Content moves under a still pointer while scrolling (pinned rail,
    // smooth scroll) — re-check what's underneath so the label never goes stale.
    function onScroll() {
      if (lastX < 0) return;
      resolve(document.elementFromPoint(lastX, lastY));
    }
    const onLeave = () => setHidden(true);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = label ? 88 : hovering ? 44 : 12;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[200] flex items-center justify-center rounded-full font-mono text-[11px] uppercase tracking-[0.08em] text-paper"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{
        width: size,
        height: size,
        opacity: hidden ? 0 : 1,
        backgroundColor: hovering && !label ? "rgba(11,110,121,0)" : "rgba(11,110,121,1)",
      }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
    >
      {label && <span>{label}</span>}
      {hovering && !label && <span className="absolute inset-0 rounded-full border-[1.5px] border-signal" />}
    </motion.div>
  );
}
