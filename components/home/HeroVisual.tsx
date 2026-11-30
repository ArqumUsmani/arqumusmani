"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { useScroll } from "motion/react";
import { canUseWebGL, whenIdle } from "@/components/three/capability";
import { SceneBoundary } from "@/components/three/SceneBoundary";
import type { FanCard } from "@/components/three/HeroFan";
import { cn } from "@/lib/cn";

const HeroFan = dynamic(() => import("@/components/three/HeroFan"), { ssr: false });

/**
 * The fan of project cards between the two halves of the name. Renders a
 * CSS fan immediately (crisp, zero-JS-cost, and the permanent fallback),
 * then — on capable devices, once the main thread is idle — swaps in the
 * WebGL fan that tilts with the cursor and spreads as you scroll.
 */
export function HeroVisual({ cards, sectionRef }: { cards: FanCard[]; sectionRef: React.RefObject<HTMLElement | null> }) {
  const [want3d, setWant3d] = useState(false);
  const [ready, setReady] = useState(false);
  const [hovering, setHovering] = useState(false);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });

  useEffect(() => {
    if (!canUseWebGL()) return;
    return whenIdle(() => setWant3d(true));
  }, []);

  const onReady = useCallback(() => setReady(true), []);

  return (
    <div data-cursor={hovering ? "View" : undefined} className="relative h-full w-full">
      <CssFan cards={cards} className={cn("transition-opacity duration-700", ready && "pointer-events-none opacity-0")} />
      {want3d && (
        // Taller than its band so the cards can overlap the name, like the CSS fan.
        <div className={cn("absolute inset-x-0 -inset-y-[35%] transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}>
          <SceneBoundary onError={() => setReady(false)}>
            <HeroFan cards={cards} progress={scrollYProgress} onReady={onReady} onHoverChange={setHovering} />
          </SceneBoundary>
        </div>
      )}
    </div>
  );
}

function CssFan({ cards, className }: { cards: FanCard[]; className?: string }) {
  const shown = cards.slice(0, 5);
  return (
    <div className={cn("group/fan absolute inset-0 flex items-center justify-center [perspective:1400px]", className)}>
      {shown.map((card, i) => {
        const offset = i - (shown.length - 1) / 2;
        return (
          <Link
            key={card.id}
            href={card.href}
            data-cursor="View"
            aria-label={`Case study: ${card.title}`}
            className="absolute w-[min(52vw,340px)] overflow-hidden rounded-xl border-[1.5px] border-mist bg-fog shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] transition-transform duration-700 ease-signature hover:z-20 hover:!scale-105 md:w-[min(30vw,380px)]"
            style={
              {
                zIndex: 10 - Math.abs(offset),
                transform: `translateX(calc(${offset} * var(--fan-x))) translateY(${Math.abs(offset) * 10}px) rotate(${offset * 7}deg)`,
                "--fan-x": "clamp(48px, 9vw, 150px)",
              } as React.CSSProperties
            }
          >
            <Image src={card.cover} alt="" width={800} height={500} className="h-auto w-full" priority={i === 2} unoptimized />
          </Link>
        );
      })}
    </div>
  );
}
