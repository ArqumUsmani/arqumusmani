"use client";

import { createRef, useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionHeading, NextUp } from "@/components/primitives/SectionHeading";
import { canUseWebGL, whenIdle } from "@/components/three/capability";
import { SceneBoundary } from "@/components/three/SceneBoundary";
import type { SceneSlot } from "@/components/three/InterestsScene";
import { INTERESTS } from "@/data/about";
import { cn } from "@/lib/cn";

const InterestsScene = dynamic(() => import("@/components/three/InterestsScene"), { ssr: false });

/**
 * "Beyond the screen": a 3D object per interest (WebGL on capable devices,
 * an SVG glyph otherwise). Click / tap / Enter flips the tile to the photo.
 */
export function Interests({ years }: { years: number }) {
  const section = useRef<HTMLElement>(null);
  const tracks = useMemo(() => INTERESTS.map(() => createRef<HTMLDivElement>()), []);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [hovered, setHovered] = useState<string | null>(null);
  const [want3d, setWant3d] = useState(false);
  const [ready, setReady] = useState(false);
  const [near, setNear] = useState(false);

  // Only load (and only render) the scene while the section is near view.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: "300px 0px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!near || want3d || !canUseWebGL()) return;
    return whenIdle(() => setWant3d(true));
  }, [near, want3d]);

  const onReady = useCallback(() => setReady(true), []);

  const slots: SceneSlot[] = INTERESTS.map((interest, i) => ({
    id: interest.id,
    model: interest.model,
    track: tracks[i] as React.RefObject<HTMLElement>,
    hovered: hovered === interest.id,
    visible: !flipped[interest.id],
  }));

  return (
    <section ref={section} id="beyond" className="relative border-t-[1.5px] border-mist py-24 md:py-36">
      <Container>
        <SectionHeading
          index="05"
          eyebrow="Beyond the screen"
          title={
            <>
              The person <span className="text-signal">behind</span> the pixels.
            </>
          }
          lead="What I do away from Figma, and why it makes me better at it. Tap a card to flip it."
        />

        <div className="mt-16 grid gap-4 md:mt-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <figure className="card-hairline relative flex h-full min-h-[520px] flex-col justify-between overflow-hidden p-6">
              <div className="relative z-10">
                <p className="font-mono text-mono-label uppercase text-ash">About</p>
                <p className="mt-4 font-display text-display-m text-ink">
                  Designer. Developer. <span className="text-signal">Rider.</span>
                </p>
              </div>
              <span aria-hidden="true" className="absolute bottom-[18%] left-1/2 aspect-square w-[78%] -translate-x-1/2 rounded-full bg-signal" />
              <Image
                src="/about/portrait.webp"
                alt="Portrait of Arqum Usmani"
                width={900}
                height={1210}
                sizes="(max-width: 1024px) 80vw, 30vw"
                className="relative mx-auto -mb-6 mt-auto h-auto w-[78%] grayscale"
              />
              <figcaption className="relative -mx-6 -mb-6 border-t-[1.5px] border-mist bg-fog/90 p-6 backdrop-blur">
                <p className="text-body-s text-graphite">
                  <span className="text-ink">I&rsquo;m Arqum.</span> I&rsquo;ve spent {years}+ years designing and building software for factory floors, fuel
                  stations, hospitals and HR teams. When I&rsquo;m not working, I&rsquo;m usually doing one of these.
                </p>
              </figcaption>
            </figure>
          </Reveal>

          <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:col-span-8">
          {INTERESTS.map((interest, i) => {
            const isFlipped = Boolean(flipped[interest.id]);
            return (
              <li key={interest.id}>
                <Reveal index={i} className="[perspective:1200px]">
                  <button
                    type="button"
                    aria-pressed={isFlipped}
                    aria-label={`${interest.title}: ${interest.line} ${isFlipped ? "Flip back" : "Flip card"}`}
                    onClick={() => setFlipped((f) => ({ ...f, [interest.id]: !f[interest.id] }))}
                    onPointerEnter={() => setHovered(interest.id)}
                    onPointerLeave={() => setHovered((h) => (h === interest.id ? null : h))}
                    data-cursor={isFlipped ? "Back" : "Flip"}
                    className={cn(
                      "preserve-3d relative block aspect-square w-full text-left transition-transform duration-700 ease-signature active:!scale-100",
                      isFlipped && "[transform:rotateY(180deg)]",
                    )}
                  >
                    {/* Front */}
                    <span className="backface-hidden card-hairline absolute inset-0 flex flex-col overflow-hidden p-4 md:p-6">
                      <span className="flex items-center justify-between font-mono text-mono-label uppercase text-ash">
                        <span>0{i + 1}</span>
                        <span aria-hidden="true">↻</span>
                      </span>
                      <span ref={tracks[i]} className="relative -mx-4 flex-1 md:-mx-6">
                        <Glyph model={interest.model} className={cn("transition-opacity duration-700", ready && "opacity-0")} />
                      </span>
                      <span className="font-display text-body-l font-medium text-ink md:text-display-m">{interest.title}</span>
                    </span>

                    {/* Back */}
                    <span className="backface-hidden absolute inset-0 flex flex-col justify-end overflow-hidden rounded-[var(--radius-xl)] border-[1.5px] border-signal bg-signal p-4 text-paper [transform:rotateY(180deg)] md:p-6">
                      {interest.photo ? (
                        <>
                          <Image src={interest.photo} alt="" fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover" />
                          <span className="absolute inset-0 bg-gradient-to-t from-paper/90 via-paper/20 to-transparent" />
                          <span className="relative text-body-s text-ink">{interest.line}</span>
                        </>
                      ) : (
                        <>
                          <span className="absolute left-4 top-4 font-mono text-mono-label uppercase md:left-6 md:top-6">{interest.title}</span>
                          <span className="font-display text-body-s font-medium leading-snug md:text-body-l">{interest.line}</span>
                        </>
                      )}
                    </span>
                  </button>
                </Reveal>
              </li>
            );
          })}
          </ul>
        </div>

        <NextUp href="#hire" label="Working together" />
      </Container>

      {want3d && (
        <SceneBoundary onError={() => setReady(false)}>
          <InterestsScene slots={slots} active={near} onReady={onReady} />
        </SceneBoundary>
      )}
    </section>
  );
}

/** Lightweight SVG stand-ins shown before (or instead of) the WebGL objects. */
function Glyph({ model, className }: { model: SceneSlot["model"]; className?: string }) {
  const common = "absolute inset-0 m-auto h-1/2 w-1/2 text-graphite";
  const paths: Record<SceneSlot["model"], React.ReactNode> = {
    controller: (
      <>
        <path d="M18 34h28a10 10 0 0 1 10 10l-2 8a6 6 0 0 1-10 2l-6-6H26l-6 6a6 6 0 0 1-10-2l-2-8a10 10 0 0 1 10-10z" />
        <path d="M22 41v8M18 45h8" />
        <circle cx="44" cy="42" r="2" fill="#e9a23b" stroke="none" />
        <circle cx="48" cy="46" r="2" />
      </>
    ),
    cat: (
      <>
        <path d="M16 26l4-12 9 8h6l9-8 4 12v12c0 12-9 18-16 18s-16-6-16-18z" />
        <circle cx="26" cy="36" r="2.5" fill="#e9a23b" stroke="none" />
        <circle cx="38" cy="36" r="2.5" fill="#e9a23b" stroke="none" />
        <path d="M32 42v2M28 46c2 2 6 2 8 0" />
      </>
    ),
    helmet: (
      <>
        <path d="M12 40a20 20 0 0 1 40 0v10H22a10 10 0 0 1-10-10z" />
        <path d="M30 32h20v8H30z" />
        <path d="M14 30h36" stroke="#e9a23b" />
      </>
    ),
    globe: (
      <>
        <circle cx="32" cy="32" r="18" />
        <path d="M14 32h36M32 14c6 6 6 30 0 36M32 14c-6 6-6 30 0 36" />
        <circle cx="40" cy="24" r="2.5" fill="#e9a23b" stroke="none" />
      </>
    ),
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={cn(common, className)}>
      {paths[model]}
    </svg>
  );
}
