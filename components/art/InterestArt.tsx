"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { OBJECT_SIZES } from "@/components/art/object-sizes";
import type { InterestModel } from "@/data/about";
import { cn } from "@/lib/cn";

/** The one move each object makes when its tile is hovered. */
const FLOURISH: Record<InterestModel, string> = {
  controller: "art-rumble", // rumble, like a controller's haptics
  cat: "art-purr",
  helmet: "art-nod",
  globe: "art-wobble",
};

/** Seen at an angle, the controller's lowest point is one grip; its shadow
 * belongs under the whole pad. */
const FOOT_OVERRIDE: Partial<Record<InterestModel, { x: number; w: number }>> = { controller: { x: 47, w: 78 } };

/**
 * An interest's 3D render (public/objects/<model>.webp) floating over a soft
 * contact shadow that stays on the floor. It tilts toward the pointer while
 * its tile is hovered and plays its flourish each time the hover starts.
 * Still under reduced motion.
 */
export function InterestArt({ model, hovered, index }: { model: InterestModel; hovered: boolean; index: number }) {
  const reduceMotion = useReducedMotion();
  const root = useRef<HTMLSpanElement>(null);
  const flourish = useRef<HTMLSpanElement>(null);
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const spring = { stiffness: 150, damping: 18, mass: 0.5 };
  const rotateX = useSpring(tx, spring);
  const rotateY = useSpring(ty, spring);
  const delay = `${-index * 1.25}s`; // tiles float out of step

  // Tilt toward the pointer across the whole tile, not just the art.
  useEffect(() => {
    const tile = root.current?.closest("button");
    if (!tile || reduceMotion) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = tile.getBoundingClientRect();
      ty.set((((e.clientX - r.left) / r.width) * 2 - 1) * 16);
      tx.set((((e.clientY - r.top) / r.height) * 2 - 1) * -12);
    };
    const onLeave = () => {
      tx.set(0);
      ty.set(0);
    };
    tile.addEventListener("pointermove", onMove);
    tile.addEventListener("pointerleave", onLeave);
    return () => {
      tile.removeEventListener("pointermove", onMove);
      tile.removeEventListener("pointerleave", onLeave);
    };
  }, [reduceMotion, tx, ty]);

  // Play the flourish each time a hover starts.
  useEffect(() => {
    const el = flourish.current;
    if (!hovered || !el || reduceMotion) return;
    el.classList.remove(FLOURISH[model]);
    void el.offsetWidth;
    el.classList.add(FLOURISH[model]);
  }, [hovered, model, reduceMotion]);

  const foot = { ...OBJECT_SIZES[model].foot, ...FOOT_OVERRIDE[model] };

  return (
    // A square box matching the image canvas, so footprint % line up.
    <span ref={root} aria-hidden="true" className="absolute left-1/2 top-1/2 block aspect-square h-[92%] -translate-x-1/2 -translate-y-1/2 [perspective:700px]">
      <span
        className="art-shadow absolute block rounded-full"
        style={{
          left: `${foot.x - foot.w * 0.55}%`,
          width: `${foot.w * 1.1}%`,
          top: `${foot.y - 4.5}%`,
          height: "9%",
          background: "radial-gradient(closest-side, rgb(17 17 17 / 0.26), rgb(17 17 17 / 0.1) 60%, transparent)",
          animationDelay: delay,
        }}
      />
      <span className="art-float absolute inset-0 block" style={{ animationDelay: delay }}>
        <motion.span
          className={cn("absolute inset-0 block transition-[scale] duration-500 ease-signature", hovered && "scale-[1.06]")}
          style={{ rotateX, rotateY }}
        >
          <span ref={flourish} className="absolute inset-0 block">
            <Image src={`/objects/${model}.webp`} alt="" fill sizes="(min-width: 1024px) 18vw, 40vw" className="select-none object-contain" draggable={false} />
          </span>
        </motion.span>
      </span>
    </span>
  );
}
