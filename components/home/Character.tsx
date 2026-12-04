"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { RIG } from "@/components/home/character-rig";
import { track } from "@/lib/track";

const LINES = ["Hey, I’m Arqum!", "I design it. I ship it.", "Psst: poke the feathers too.", "Messy workflow? Let’s talk."];

/**
 * The 3D character as a light 2.5D rig: one shared canvas, stacked layers
 * (forearm behind the body, irises clipped to each eye). Built by
 * scripts/make-character-rig.mjs.
 *
 * - Idle: breathes, blinks, waves hello once on load.
 * - Pointer: the eyes follow the cursor anywhere on the page.
 * - Hover: waves.
 * - Click / tap / Enter: hops, waves and says something (cycles through LINES).
 */
export function Character() {
  const reduceMotion = useReducedMotion();
  const root = useRef<HTMLButtonElement>(null);
  const rig = useRef<HTMLSpanElement>(null);
  const arm = useRef<HTMLSpanElement>(null);
  const lids = useRef<HTMLSpanElement[]>([]);
  // `n` counts pokes, so each new line re-mounts and springs in again.
  const [say, setSay] = useState<{ line: number; n: number } | null>(null);
  const said = useRef(0);
  const hideTimer = useRef<number | undefined>(undefined);

  // Iris offset, as a fraction of the travel (-1..1 sideways, 0..1 down).
  const ex = useMotionValue(0);
  const ey = useMotionValue(0);
  const spring = { stiffness: 260, damping: 24, mass: 0.4 };
  const sx = useSpring(ex, spring);
  const sy = useSpring(ey, spring);
  const irisX = useTransform(sx, (v) => `${v * RIG.irisTravel.x}%`);
  const irisY = useTransform(sy, (v) => `${v * RIG.irisTravel.down}%`);

  const restart = (el: Element | null | undefined, cls: string) => {
    if (!el) return;
    el.classList.remove(cls);
    void (el as HTMLElement).offsetWidth;
    el.classList.add(cls);
  };
  const wave = () => {
    if (!reduceMotion) restart(arm.current, "char-wave");
  };

  // Eyes follow the pointer; with no pointer for a while they glance around.
  useEffect(() => {
    if (reduceMotion) return;
    let idle = 0;
    let glance: number | undefined;
    const midX = (RIG.eyes.l.centre[0] + RIG.eyes.r.centre[0]) / 200;
    const midY = (RIG.eyes.l.centre[1] + RIG.eyes.r.centre[1]) / 200;
    const look = (x: number, y: number) => {
      const el = root.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = x - (r.left + r.width * midX);
      const dy = y - (r.top + r.height * midY);
      const dist = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, dist / 260);
      ex.set((dx / dist) * reach);
      ey.set(Math.max(0, (dy / dist) * reach));
    };
    const onMove = (e: PointerEvent) => {
      idle = performance.now();
      look(e.clientX, e.clientY);
    };
    const wander = () => {
      if (performance.now() - idle > 3500) {
        const a = Math.random() * Math.PI;
        ex.set(Math.cos(a) * (Math.random() * 0.9));
        ey.set(Math.random() < 0.5 ? 0 : Math.random() * 0.8);
      }
      glance = window.setTimeout(wander, 1800 + Math.random() * 2200);
    };
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerdown", onMove, { passive: true });
    glance = window.setTimeout(wander, 2500);
    return () => {
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onMove);
      window.clearTimeout(glance);
    };
  }, [reduceMotion, ex, ey]);

  // Blink every few seconds (now and then a double blink), and wave hello once.
  useEffect(() => {
    if (reduceMotion) return;
    let t: number | undefined;
    const blink = () => {
      lids.current.forEach((l) => restart(l, "char-blink"));
      const twice = Math.random() < 0.2;
      t = window.setTimeout(twice ? () => (lids.current.forEach((l) => restart(l, "char-blink")), (t = window.setTimeout(blink, 3000 + Math.random() * 3000))) : blink, twice ? 260 : 2600 + Math.random() * 3400);
    };
    t = window.setTimeout(blink, 1800);
    const hello = window.setTimeout(() => restart(arm.current, "char-wave"), 1100);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(hello);
    };
  }, [reduceMotion]);

  useEffect(() => () => window.clearTimeout(hideTimer.current), []);

  const poke = () => {
    const next = said.current % LINES.length;
    said.current += 1;
    setSay({ line: next, n: said.current });
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setSay(null), 2800);
    if (!reduceMotion) {
      restart(rig.current, "char-hop");
      restart(arm.current, "char-wave");
    }
    track("character_poke", { line: next });
  };

  const eye = (side: "l" | "r") => {
    const e = RIG.eyes[side];
    return (
      <span
        key={side}
        aria-hidden="true"
        className="absolute inset-0"
        style={{ maskImage: `url(/character/eye-${side}.png)`, maskSize: "100% 100%", maskRepeat: "no-repeat", WebkitMaskImage: `url(/character/eye-${side}.png)`, WebkitMaskSize: "100% 100%", WebkitMaskRepeat: "no-repeat" }}
      >
        <motion.span className="absolute inset-0" style={{ x: irisX, y: irisY }}>
          <Image src={`/character/iris-${side}.webp`} alt="" fill sizes="(min-width: 1024px) 420px, 74vw" className="select-none" draggable={false} />
        </motion.span>
        <span
          ref={(el) => {
            if (el) lids.current[side === "l" ? 0 : 1] = el;
          }}
          className="char-lid absolute origin-top"
          style={{ left: `${e.left}%`, top: `${e.top}%`, width: `${e.width}%`, height: `${e.height}%`, backgroundColor: e.skin }}
        />
      </span>
    );
  };

  return (
    <div className="relative">
      <style>{`
        .char-rig { transform-origin: 50% 100%; }
        .char-breathe { animation: char-breathe 4.2s ease-in-out infinite; transform-origin: 50% 100%; }
        @keyframes char-breathe { 50% { transform: scale(1.006, 1.012); } }
        .char-hop { animation: char-hop 0.75s cubic-bezier(0.3, 0.7, 0.4, 1); }
        @keyframes char-hop {
          0% { transform: none; }
          18% { transform: translateY(0) scale(1.04, 0.95); }
          45% { transform: translateY(-5%) scale(0.97, 1.04); }
          72% { transform: translateY(0) scale(1.03, 0.97); }
          100% { transform: none; }
        }
        .char-arm { transform-origin: ${RIG.armPivot[0]}% ${RIG.armPivot[1]}%; }
        .char-wave { animation: char-wave 1.15s ease-in-out; }
        @keyframes char-wave {
          0%, 100% { transform: rotate(0deg); }
          15% { transform: rotate(9deg); }
          35% { transform: rotate(-6deg); }
          55% { transform: rotate(8deg); }
          75% { transform: rotate(-4deg); }
        }
        .char-lid { transform: scaleY(0); box-shadow: inset 0 -2px 0 rgb(40 26 22 / 0.85); }
        .char-blink { animation: char-blink 0.17s ease-in-out; }
        @keyframes char-blink { 50% { transform: scaleY(1); } }
        @media (prefers-reduced-motion: reduce) {
          .char-breathe, .char-hop, .char-wave, .char-blink { animation: none; }
        }
      `}</style>

      <button
        ref={root}
        type="button"
        onClick={poke}
        onPointerEnter={(e) => e.pointerType === "mouse" && wave()}
        aria-label="Say hi to Arqum’s character"
        data-cursor="hover"
        className="relative block w-full cursor-pointer select-none rounded-[var(--radius-xl)] active:!scale-100"
        style={{ aspectRatio: `${RIG.width} / ${RIG.height}` }}
      >
        <span className="char-breathe absolute inset-0">
          <span ref={rig} className="char-rig absolute inset-0">
            {/* Forearm sits behind the body so the sleeve hides the elbow joint. */}
            <span ref={arm} aria-hidden="true" className="char-arm absolute inset-0">
              <Image src="/character/arm.webp" alt="" fill sizes="(min-width: 1024px) 420px, 74vw" className="select-none" draggable={false} />
            </span>
            <Image
              src="/character/body.webp"
              alt="3D character of Arqum Usmani waving"
              fill
              priority
              sizes="(min-width: 1024px) 420px, 74vw"
              className="select-none"
              draggable={false}
            />
            {eye("l")}
            {eye("r")}
          </span>
        </span>
      </button>

      {/* Speech bubble, top right of the head. */}
      <p aria-live="polite" className="pointer-events-none absolute right-[2%] top-[6%] z-10 max-w-[13rem]">
        {say && (
          <motion.span
            key={say.n}
            initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 380, damping: 22 }}
            className="relative inline-block origin-bottom-left rounded-2xl rounded-bl-md bg-ink px-4 py-2 text-body-s font-medium text-paper shadow-[0_12px_30px_-12px_rgb(17_17_17/0.45)]"
          >
            {LINES[say.line]}
          </motion.span>
        )}
      </p>
    </div>
  );
}
