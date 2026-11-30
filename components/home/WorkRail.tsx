"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { ProjectSummary } from "@/lib/content/projects";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Flagship case studies as a horizontal rail. Desktop (motion allowed): the
 * section pins and vertical scroll drives the rail sideways. Everywhere
 * else: a native, swipeable scroll-snap row — no scroll hijacking.
 */
export function WorkRail({ projects, moreCount }: { projects: ProjectSummary[]; moreCount: number }) {
  const scope = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current;
        if (!el || !scope.current) return;
        const distance = () => el.scrollWidth - el.clientWidth;
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: scope.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            },
          },
        });
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} className="relative lg:flex lg:h-[100svh] lg:flex-col lg:justify-center">
      <div
        ref={track}
        className="flex snap-x snap-mandatory scroll-px-[clamp(1.25rem,5vw,6rem)] gap-5 overflow-x-auto px-[clamp(1.25rem,5vw,6rem)] pb-6 [scrollbar-width:none] md:gap-8 lg:snap-none lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project, i) => (
          <RailCard key={project.id} project={project} index={i} total={projects.length} />
        ))}
        <a
          href="#more-work"
          data-cursor="hover"
          className="group flex w-[70vw] shrink-0 snap-start flex-col justify-between rounded-[var(--radius-xl)] border-[1.5px] border-dashed border-mist p-8 transition-colors hover:border-signal sm:w-[46vw] lg:w-[24vw]"
        >
          <span className="font-mono text-mono-label uppercase text-ash">And more</span>
          <span>
            <span className="block font-display text-display-l leading-none text-ink">+{moreCount}</span>
            <span className="mt-3 block text-body text-graphite">more projects across enterprise, IoT, healthcare and web.</span>
          </span>
          <span className="grid h-12 w-12 place-items-center rounded-full border-[1.5px] border-mist text-ink transition-all group-hover:translate-y-1 group-hover:border-signal group-hover:bg-signal group-hover:text-paper">↓</span>
        </a>
      </div>

      <div className="mx-[clamp(1.25rem,5vw,6rem)] mt-8 hidden h-[1.5px] bg-mist lg:block" aria-hidden="true">
        <div ref={bar} className="h-[1.5px] origin-left scale-x-0 bg-signal" />
      </div>
    </div>
  );
}

function RailCard({ project, index, total }: { project: ProjectSummary; index: number; total: number }) {
  return (
    <Link
      href={project.href!}
      data-cursor="View"
      className="group relative flex w-[84vw] shrink-0 snap-start flex-col sm:w-[62vw] lg:w-[44vw] xl:w-[40vw]"
    >
      <div className="relative overflow-hidden rounded-[var(--radius-xl)] border-[1.5px] border-mist bg-fog">
        {project.cover && (
          <Image
            src={project.cover}
            alt=""
            width={1600}
            height={1000}
            unoptimized
            className="aspect-[16/10] h-auto w-full object-cover transition-transform duration-[1.2s] ease-signature group-hover:scale-[1.04]"
          />
        )}
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-full bg-paper/80 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink backdrop-blur">{project.domain}</span>
          {project.nda ? (
            <span className="rounded-full bg-paper/80 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ash backdrop-blur">NDA</span>
          ) : (
            project.liveUrl && <span className="rounded-full bg-signal px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-paper">Live</span>
          )}
        </div>
        <span className="absolute right-4 top-4 font-mono text-mono-label text-ash">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="font-display text-display-m text-ink transition-colors duration-300 group-hover:text-signal">{project.title}</h3>
          <p className="mt-2 font-mono text-mono-label uppercase text-ash">
            {project.client} <span className="text-mist">/</span> {project.period}
          </p>
        </div>
        <span aria-hidden="true" className="mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-full border-[1.5px] border-mist text-ink transition-all duration-300 group-hover:rotate-[-45deg] group-hover:border-signal group-hover:bg-signal group-hover:text-paper">
          →
        </span>
      </div>
      <p className="mt-3 max-w-[56ch] text-body-s text-graphite">{project.summary}</p>
    </Link>
  );
}
