"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { OBJECT_SIZES } from "@/components/art/object-sizes";
import { cn } from "@/lib/cn";

const { width: W, height: H } = OBJECT_SIZES.feather;

/**
 * The peacock feather as a glyph: sized in em (set its height; width follows
 * the feather) so it sits inside a headline like a letter. Pure CSS 3D on the
 * render in public/objects/feather.webp: it sways from its quill, leans toward
 * the pointer, twirls on hover and double-twirls with a pop when poked.
 */
export function PeacockEye({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const wrap = useRef<HTMLSpanElement>(null);
  const spin = useRef<HTMLSpanElement>(null);
  const pop = useRef<HTMLSpanElement>(null);
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const spring = { stiffness: 140, damping: 16, mass: 0.5 };
  const rotateX = useSpring(tx, spring);
  const rotateY = useSpring(ty, spring);

  // Lean toward the pointer wherever it is on the page (mouse only).
  useEffect(() => {
    if (reduceMotion) return;
    const onMove = (e: PointerEvent) => {
      const el = wrap.current;
      if (e.pointerType !== "mouse" || !el) return;
      const r = el.getBoundingClientRect();
      const clamp = (v: number) => Math.max(-1, Math.min(1, v));
      ty.set(clamp((e.clientX - (r.left + r.width / 2)) / 450) * 35);
      tx.set(clamp((e.clientY - (r.top + r.height / 2)) / 450) * -22);
    };
    addEventListener("pointermove", onMove, { passive: true });
    return () => removeEventListener("pointermove", onMove);
  }, [reduceMotion, tx, ty]);

  const restart = (el: HTMLElement | null, cls: string) => {
    if (!el) return;
    el.classList.remove("feather-twirl", "feather-twirl-2", "feather-pop");
    void el.offsetWidth;
    el.classList.add(cls);
  };

  return (
    <span
      ref={wrap}
      aria-hidden="true"
      className={cn("relative inline-block shrink-0 cursor-pointer select-none [perspective:420px]", className)}
      style={{ aspectRatio: `${W} / ${H}` }}
      onPointerEnter={() => !spin.current?.classList.contains("feather-twirl-2") && restart(spin.current, "feather-twirl")}
      onClick={() => {
        restart(spin.current, "feather-twirl-2");
        restart(pop.current, "feather-pop");
      }}
    >
      <motion.span className="absolute inset-0 block [transform-style:preserve-3d]" style={{ rotateX, rotateY }}>
        <span className="feather-sway absolute inset-0 block [transform-style:preserve-3d]">
          <span ref={spin} className="absolute inset-0 block [transform-style:preserve-3d]">
            <span ref={pop} className="absolute inset-0 block">
              <Image src="/objects/feather.webp" alt="" width={W} height={H} sizes="(min-width: 1024px) 96px, 56px" className="h-full w-full" draggable={false} />
            </span>
          </span>
        </span>
      </motion.span>
    </span>
  );
}
