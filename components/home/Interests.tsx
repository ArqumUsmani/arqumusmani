"use client";

import { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { InterestArt } from "@/components/art/InterestArt";
import { INTERESTS } from "@/data/about";
import { cn } from "@/lib/cn";

/**
 * "Beyond the screen": a 3D render per interest that floats, tilts toward the
 * pointer and plays a flourish on hover. Click / tap / Enter flips the tile
 * to the photo.
 */
export function Interests({ index }: { index: string }) {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="beyond" className="relative border-t-[1px] border-mist py-24 md:py-32">
      <Container>
        <SectionHeading
          index={index}
          eyebrow="Beyond the screen"
          title={
            <>
              The person <span className="text-signal">behind</span> the pixels.
            </>
          }
          lead="What I do away from Figma. Tap a card to flip it."
        />

        <ul className="mt-14 grid grid-cols-2 gap-4 md:mt-16 lg:grid-cols-4">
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
                      <span className="relative -mx-4 flex-1 md:-mx-6">
                        <InterestArt model={interest.model} hovered={hovered === interest.id && !isFlipped} index={i} />
                      </span>
                      <span className="font-display text-body-l font-medium text-ink md:text-display-m">{interest.title}</span>
                    </span>

                    {/* Back */}
                    <span className="backface-hidden absolute inset-0 flex flex-col justify-end overflow-hidden rounded-[var(--radius-xl)] border-[1px] border-signal bg-signal p-4 text-paper [transform:rotateY(180deg)] md:p-6">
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
      </Container>
    </section>
  );
}

