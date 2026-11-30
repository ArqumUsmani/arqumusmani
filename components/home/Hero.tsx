"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Container } from "@/components/primitives/Container";
import { Button } from "@/components/primitives/Button";
import { TOOLS } from "@/data/about";
import { SITE_CONFIG, bookingHref } from "@/lib/site-config";

/**
 * Centred portrait hero: role on the left, intro on the right, the figure in
 * the middle with the name set across its base. The figure is
 * public/about/hero-figure.webp — regenerate it with
 * `node scripts/make-hero-figure.mjs <cut-out.png>` to swap in the 3D character.
 */
export function Hero({ years }: { years: number }) {
  return (
    <section id="top" className="relative overflow-hidden pt-24 md:pt-28">
      <style>{`
        .hero-in { animation: hero-in 1s cubic-bezier(0.16,1,0.3,1) both; }
        @keyframes hero-in { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
      `}</style>
      <div aria-hidden="true" className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_40%,black_10%,transparent_65%)]" />

      <Container className="relative">
        <h1 className="sr-only">
          Arqum Usmani, {SITE_CONFIG.role}
        </h1>

        <div className="grid items-center gap-8 lg:grid-cols-[1fr_minmax(0,32rem)_1fr] lg:gap-8">
          {/* Left: role */}
          <div className="hero-in order-2 text-center lg:order-1 lg:text-left" style={{ animationDelay: "0.25s" }}>
            <span aria-hidden="true" className="mx-auto block h-[1.5px] w-14 bg-ink lg:mx-0" />
            <p className="mt-5 font-display text-[clamp(1.5rem,2.1vw,2rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
              Product Designer
              <br />
              <span className="text-ash">&amp;</span> UI Engineer
            </p>
            <p className="mt-4 font-mono text-mono-label uppercase text-ash">{years}+ years · Design + code</p>
          </div>

          {/* Centre: figure + name */}
          <div className="order-1 lg:order-2">
            <HeroFigure />
          </div>

          {/* Right: intro + CTAs */}
          <div className="hero-in order-3 text-center lg:text-left" style={{ animationDelay: "0.35s" }}>
            <p className="mx-auto max-w-[34ch] text-body text-graphite lg:mx-0">
              Hi, I&rsquo;m Arqum. I design <span className="text-ink">and build</span> calm, simple products out of complex enterprise, healthcare
              and industrial workflows.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 font-mono text-mono-label uppercase text-ink">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
              </span>
              {SITE_CONFIG.availability}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Button href={bookingHref()} magnetic event="cta_book_call" icon="arrow-up-right">
                Book a call
              </Button>
              <Button href="#work" variant="ghost" icon="arrow">
                See my work
              </Button>
            </div>
          </div>
        </div>

        {/* Tools strip */}
        <ul
          aria-label="Tools I work with"
          className="hero-in mx-auto mt-10 flex max-w-[60rem] flex-wrap items-center justify-center gap-x-8 gap-y-3 pb-14 md:mt-12 md:pb-20"
          style={{ animationDelay: "0.5s" }}
        >
          {TOOLS.slice(0, 8).map((tool) => (
            <li key={tool} className="font-display text-body-l font-medium tracking-[-0.01em] text-ash/80 transition-colors hover:text-ink">
              {tool}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** The portrait, tilting gently toward the cursor, with the name across its base. */
function HeroFigure() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 120, damping: 18, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, [-1, 1], [-7, 7]), spring);
  const rotateX = useSpring(useTransform(py, [-1, 1], [5, -5]), spring);
  const shiftX = useSpring(useTransform(px, [-1, 1], [-14, 14]), spring);

  return (
    <div
      ref={ref}
      className="relative mx-auto max-w-[34rem] [perspective:1200px]"
      onPointerMove={(e) => {
        if (reduceMotion || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        px.set(((e.clientX - r.left) / r.width) * 2 - 1);
        py.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
    >
      {/* Peacock glow + ring behind the figure */}
      <div aria-hidden="true" className="absolute left-1/2 top-[38%] aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/20 blur-[70px]" />
      <motion.div
        aria-hidden="true"
        style={{ x: shiftX }}
        className="absolute left-1/2 top-[38%] aspect-square w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-signal/30"
      />

      <motion.div
        style={reduceMotion ? undefined : { rotateX, rotateY }}
        className="hero-in relative mx-auto w-[78%] [transform-style:preserve-3d]"
      >
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/about/hero-figure.webp"
            alt="Arqum Usmani"
            width={1041}
            height={1400}
            priority
            sizes="(min-width: 1024px) 420px, 78vw"
            className="h-auto w-full select-none"
            style={{
              maskImage: "linear-gradient(to bottom, black 50%, transparent 80%), linear-gradient(to right, transparent, black 14%, black 86%, transparent)",
              maskComposite: "intersect",
            }}
            draggable={false}
          />
        </motion.div>
      </motion.div>

      {/* Name across the base of the figure */}
      <div className="hero-in pointer-events-none absolute inset-x-0 bottom-[2%] text-center" style={{ animationDelay: "0.15s" }}>
        <p aria-hidden="true" className="font-mono text-[clamp(0.7rem,1vw,0.85rem)] font-medium uppercase tracking-[0.7em] text-signal">
          Arqum
        </p>
        <p
          aria-hidden="true"
          className="-mt-1 font-display text-[clamp(4.5rem,13vw,10rem)] font-semibold leading-[0.85] tracking-[-0.055em] text-ink"
        >
          Usmani<span className="text-signal">.</span>
        </p>
      </div>
    </div>
  );
}
