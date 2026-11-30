"use client";

import { useRef } from "react";
import { Container } from "@/components/primitives/Container";
import { Button } from "@/components/primitives/Button";
import { HeroVisual } from "@/components/home/HeroVisual";
import { RotatingBadge } from "@/components/home/RotatingBadge";
import type { FanCard } from "@/components/three/HeroFan";
import { SITE_CONFIG, bookingHref } from "@/lib/site-config";

/**
 * The "sandwich" hero: name / fan of real project cards / positioning.
 * Every line rises out of a mask after the intro loader (or immediately on
 * a repeat visit — see the --hero-delay rules below and Loader.tsx).
 */
export function Hero({ cards, years }: { cards: FanCard[]; years: number }) {
  const ref = useRef<HTMLElement>(null);

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24 md:pt-28">
      <style>{`
        :root { --hero-delay: 1.3s; }
        html.intro-seen { --hero-delay: 0.1s; }
        .hero-rise { animation: hero-rise 1.1s cubic-bezier(0.16,1,0.3,1) var(--hero-delay) both; }
        .hero-fade { animation: hero-fade 1s ease var(--hero-delay) both; }
        @keyframes hero-rise { from { transform: translateY(108%); } to { transform: translateY(0); } }
        @keyframes hero-fade { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
      `}</style>
      <div aria-hidden="true" className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/10 blur-[120px]" />

      <Container className="relative z-10 flex flex-1 flex-col">
        <div className="hero-fade flex flex-wrap items-center justify-between gap-4" style={{ animationDelay: "calc(var(--hero-delay) + 0.3s)" }}>
          <p className="font-mono text-mono-label uppercase text-graphite">
            Senior {SITE_CONFIG.role} <span className="text-ash">· {years}+ years</span>
          </p>
          <p className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-mist bg-fog px-4 py-2 font-mono text-mono-label uppercase text-ink">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            {SITE_CONFIG.availability}
          </p>
        </div>

        <h1 className="relative mt-[2vh] flex flex-1 flex-col justify-center font-display text-display-2xl text-ink">
          <span className="sr-only">Arqum Usmani — {SITE_CONFIG.role}</span>
          <span aria-hidden="true" className="block overflow-hidden pb-[0.04em]">
            <span className="hero-rise block">Arqum</span>
          </span>
          {/* The fan sits between the two halves of the name and overlaps both. */}
          <span aria-hidden="true" className="relative z-20 -my-[6vh] block h-[clamp(220px,34vh,400px)] md:-my-[5vh]">
            <span className="hero-fade block h-full" style={{ animationDelay: "calc(var(--hero-delay) + 0.2s)" }}>
              <HeroVisual cards={cards} sectionRef={ref} />
            </span>
          </span>
          <span aria-hidden="true" className="-mr-[0.08em] block overflow-hidden pb-[0.04em] pr-[0.08em] text-right">
            <span className="hero-rise block" style={{ animationDelay: "calc(var(--hero-delay) + 0.08s)" }}>
              Usmani<span className="text-signal">.</span>
            </span>
          </span>
        </h1>

        <div className="hero-fade mt-6 grid gap-6 pb-8 md:mt-6 md:grid-cols-12 md:items-end md:pb-10" style={{ animationDelay: "calc(var(--hero-delay) + 0.4s)" }}>
          <div className="flex items-end gap-6 md:col-span-7">
            <RotatingBadge id="hero" text="Scroll to explore ✦ Keep going ✦ " className="hidden h-24 w-24 shrink-0 lg:block" />
            <p className="max-w-[44ch] text-body-l text-graphite">
              I design <span className="text-ink">and build</span> software people stop fighting with — turning complex enterprise, healthcare and
              industrial workflows into calm, fast products.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
            <Button href={bookingHref()} size="lg" magnetic event="cta_book_call" icon="arrow-up-right">
              Book a call
            </Button>
            <Button href="#work" variant="ghost" size="lg" icon="arrow">
              See the work
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
