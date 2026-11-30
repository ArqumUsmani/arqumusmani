"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const GLYPH_W = 240;
const GLYPH_H = 320;

/**
 * A glossy 3D peacock feather, sized in em (set its height; width follows at
 * 3:4) so it sits inside a headline like a letter. It sways, tilts toward the
 * pointer, twirls on hover and pops when poked. Three.js loads after idle; until then (and
 * without WebGL) a flat SVG feather holds the same space.
 */
export function PeacockEye({ className }: { className?: string }) {
  const wrap = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const inner = useRef<HTMLSpanElement>(null);
  const poke = useRef<((amount: number) => void) | null>(null);

  useEffect(() => {
    let cancelled = false;
    let off: (() => void) | undefined;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = () =>
      import("@/components/three/peacock-renderer").then(({ getPeacockEngine }) => {
        const engine = getPeacockEngine();
        if (cancelled || !engine || !canvas.current || !wrap.current) return;
        const el = wrap.current;
        off = engine.add(canvas.current, el, still);
        poke.current = (amount) => engine.poke(el, amount);
        setReady(true);
      });
    const idle = typeof window.requestIdleCallback === "function";
    const id = idle ? window.requestIdleCallback(start, { timeout: 1500 }) : window.setTimeout(start, 400);
    return () => {
      cancelled = true;
      if (idle) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
      off?.();
    };
  }, []);

  return (
    <span
      ref={wrap}
      aria-hidden="true"
      className={cn("relative inline-block aspect-[3/4] shrink-0 cursor-pointer select-none", className)}
      onPointerEnter={() => poke.current?.(9)}
      onClick={() => {
        poke.current?.(30);
        // Restart the pop animation in place; remounting would orphan the canvas.
        const el = inner.current;
        if (!el) return;
        el.classList.remove("feather-pop");
        void el.offsetWidth;
        el.classList.add("feather-pop");
      }}
    >
      <span ref={inner} className="absolute inset-0 block">
        <FlatFeather className={cn("absolute inset-0 h-full w-full transition-opacity duration-500", ready && "opacity-0")} />
        <canvas
          ref={canvas}
          width={GLYPH_W}
          height={GLYPH_H}
          className={cn("absolute inset-0 h-full w-full transition-opacity duration-500", ready ? "opacity-100" : "opacity-0")}
        />
      </span>
    </span>
  );
}

/** Flat stand-in with the same silhouette and colours. */
function FlatFeather({ className }: { className?: string }) {
  return (
    <svg viewBox="-120 -160 240 320" className={className}>
      <path d="M0 -112 C58 -112 82 -60 82 -8 C82 44 40 84 0 112 C-40 84 -82 44 -82 -8 C-82 -60 -58 -112 0 -112Z" fill="#2f7d5b" />
      <rect x="-3.5" y="108" width="7" height="44" rx="3.5" fill="#e7dcc2" />
      <ellipse cx="0" cy="-30" rx="50" ry="59" fill="#d9a441" />
      <ellipse cx="0" cy="-28" rx="39" ry="47" fill="#1fb0aa" />
      <ellipse cx="0" cy="-25" rx="29" ry="36" fill="#9a5f2c" />
      <ellipse cx="0" cy="-22" rx="21" ry="26" fill="#173a8a" />
      <circle cx="7" cy="-30" r="5" fill="#eaf7f8" />
    </svg>
  );
}
