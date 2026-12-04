"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Container } from "@/components/primitives/Container";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { CAREER, formatCareerPeriod, type CareerEntry } from "@/data/career";
import { cn } from "@/lib/cn";

/** Timeline order: the story arc, ending on the current role. */
const ORDER = ["internships", "ingenious", "freelance", "stella", "cloudfruit", "oak-street"];
const ENTRIES = ORDER.map((id) => CAREER.find((entry) => entry.id === id)).filter(Boolean) as CareerEntry[];

function bigLabel(entry: CareerEntry) {
  if (!entry.start) return "Start";
  if (entry.end === "Present" && entry.kind === "full-time") return "Now";
  return String(entry.start.year);
}

export function Journey({ caseTitles }: { caseTitles: Record<string, string> }) {
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  useEffect(() => {
    const items = listRef.current?.querySelectorAll<HTMLElement>("[data-entry]");
    if (!items) return;
    const observer = new IntersectionObserver(
      (records) => {
        records.forEach((record) => {
          if (record.isIntersecting) setActive(Number((record.target as HTMLElement).dataset.entry));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const current = ENTRIES[active];

  return (
    <section id="journey" className="relative border-t-[1px] border-mist py-24 md:py-32">
      <Container>
        <SectionHeading
          index="03"
          eyebrow="Career journey"
          title={
            <>
              From factory floors to <span className="text-signal">patient records.</span>
            </>
          }
          lead="Industrial IoT, healthcare, AI and enterprise HCM. Every role added a harder kind of problem."
        />

        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-12">
          {/* Sticky year counter (desktop) */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-32">
              <p className="font-mono text-mono-label uppercase text-ash">Now viewing</p>
              <div className="relative mt-4 h-[clamp(7rem,13vw,12rem)] overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p
                    key={bigLabel(current)}
                    initial={{ y: reduceMotion ? 0 : "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: reduceMotion ? 0 : "-100%", opacity: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 font-display text-[clamp(7rem,13vw,12rem)] font-semibold leading-none tracking-[-0.06em] text-ink tabular-nums"
                  >
                    {bigLabel(current)}
                  </motion.p>
                </AnimatePresence>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.35 }}
                >
                  <p className="mt-4 max-w-[20ch] font-display text-[1.75rem] font-medium leading-8 tracking-[-0.02em] text-ink">{current.chapter}</p>
                  <p className="mt-2 font-mono text-mono-label uppercase text-ash">{current.org}</p>
                </motion.div>
              </AnimatePresence>
              <div className="mt-8 flex gap-2" aria-hidden="true">
                {ENTRIES.map((entry, i) => (
                  <span key={entry.id} className={cn("h-1 flex-1 rounded-full transition-colors duration-500", i <= active ? "bg-signal" : "bg-mist")} />
                ))}
              </div>
            </div>
          </div>

          {/* Timeline */}
          <ol ref={listRef} className="relative lg:col-span-8">
            <span aria-hidden="true" className="absolute bottom-0 left-[calc(0.5rem-0.5px)] top-2 w-[1px] bg-mist" />
            <motion.span aria-hidden="true" style={{ scaleY: reduceMotion ? 1 : fill }} className="absolute bottom-0 left-[calc(0.5rem-0.5px)] top-2 w-[1px] origin-top bg-signal" />

            {ENTRIES.map((entry, i) => (
              <li key={entry.id} data-entry={i} className={cn("relative pb-16 last:pb-0 md:pb-20", entry.track === "parallel" ? "pl-18 md:pl-30" : "pl-10 md:pl-14")}>
                {entry.track === "parallel" ? (
                  <span aria-hidden="true" className="absolute left-[calc(0.5rem-0.5px)] top-0 h-[calc(2rem+0.5px)] w-[calc(2.5rem+0.5px)] rounded-bl-2xl border-b-[1px] border-l-[1px] border-mist md:w-[calc(3.5rem+0.5px)]" />
                ) : null}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-0 size-4 rounded-full border-2 transition-colors duration-500",
                    entry.track === "parallel" ? "left-12 top-6 md:left-16" : "left-0",
                    i <= active ? "border-signal bg-signal" : "border-mist bg-paper",
                  )}
                />

                <div className={cn(entry.track === "parallel" && "pt-6")}>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-mono text-mono-label uppercase text-ash">{formatCareerPeriod(entry)}</p>
                    {entry.track === "parallel" && (
                      <span className="pill-6 pill-border inline-flex items-center border-mist font-mono text-[10px] uppercase tracking-[0.1em] text-ash">
                        {entry.kind === "freelance" ? "Side projects" : entry.kind === "part-time" ? "Part-time" : "In parallel"}
                      </span>
                    )}
                    {entry.end === "Present" && entry.kind === "full-time" && (
                      <span className="pill-6 inline-flex items-center bg-signal font-mono text-[10px] uppercase tracking-[0.1em] text-paper">Current</span>
                    )}
                  </div>
                  <p className="mt-4 font-display text-body-l text-graphite lg:hidden">{entry.chapter}</p>
                  <h3 className="mt-1 font-display text-display-m text-ink lg:mt-2">{entry.org}</h3>
                  <p className="mt-1 text-body text-graphite">{entry.role}</p>
                  <p className="mt-4 max-w-[60ch] text-body-s text-graphite">{entry.summary}</p>

                  {(entry.clients || entry.products) && (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label={entry.clients ? "Clients" : "Products"}>
                      {(entry.clients ?? entry.products)!.map((name) => (
                        <li key={name} className="pill-8 pill-border inline-flex items-center border-mist bg-fog font-mono text-[11px] uppercase tracking-[0.08em] text-ink">
                          {name}
                        </li>
                      ))}
                    </ul>
                  )}

                  <ul className="mt-6 space-y-2">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight} className="relative pl-4 text-body-s text-graphite">
                        <span aria-hidden="true" className="absolute left-0 top-[calc(0.75rem-2px)] h-1 w-1 rounded-full bg-signal" />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  {entry.caseStudies && entry.caseStudies.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                      {entry.caseStudies
                        .filter((slug) => caseTitles[slug])
                        .map((slug) => (
                          <Link key={slug} href={`/work/${slug}`} className="group inline-flex items-center gap-2 font-mono text-mono-label uppercase text-ink">
                            <span className="underline decoration-mist underline-offset-4 transition-colors group-hover:decoration-signal">{caseTitles[slug]}</span>
                            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                          </Link>
                        ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

      </Container>
    </section>
  );
}
