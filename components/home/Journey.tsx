"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { CAREER, formatCareerPeriod, type CareerEntry } from "@/data/career";
import { cn } from "@/lib/cn";

/** Newest first, like a CV. */
const ORDER = ["oak-street", "cloudfruit", "stella", "ingenious", "freelance", "internships"];
const ENTRIES = ORDER.map((id) => CAREER.find((entry) => entry.id === id)).filter(Boolean) as CareerEntry[];

/**
 * Career journey as a quiet list: one line per role (period, company, role,
 * chapter). Each row opens to the detail, so the page stays light and the
 * depth is one click away.
 */
export function Journey({ caseTitles }: { caseTitles: Record<string, string> }) {
  const [open, setOpen] = useState<string | null>(ENTRIES[0]?.id ?? null);
  const reduceMotion = useReducedMotion();

  return (
    <section id="journey" className="relative border-t-[1.5px] border-mist py-24 md:py-32">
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

        <ol className="mt-14 border-t-[1.5px] border-mist md:mt-16">
          {ENTRIES.map((entry, i) => {
            const isOpen = open === entry.id;
            const current = entry.end === "Present" && entry.kind === "full-time";
            const panelId = `journey-${entry.id}`;
            return (
              <li key={entry.id} className="border-b-[1.5px] border-mist">
                <Reveal index={i}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : entry.id)}
                  className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-6 text-left md:grid-cols-[11rem_1fr_1fr_auto] md:py-7"
                >
                  <span className="col-span-2 flex items-center gap-3 font-mono text-mono-label uppercase text-ash md:col-span-1">
                    {formatCareerPeriod(entry)}
                    {current && <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-label="Current role" />}
                  </span>
                  <span>
                    <span className="block font-display text-[1.5rem] font-medium leading-tight tracking-[-0.02em] text-ink transition-colors group-hover:text-signal md:text-[1.75rem]">
                      {entry.org}
                    </span>
                    <span className="mt-1 block text-body-s text-graphite">{entry.role}</span>
                  </span>
                  <span className="hidden text-body text-ash md:block">{entry.chapter}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid h-10 w-10 shrink-0 place-items-center rounded-full border-[1.5px] border-mist text-ink transition-all duration-300",
                      "group-hover:border-signal",
                      isOpen && "rotate-45 border-signal bg-signal text-paper",
                    )}
                  >
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      key="panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-8 md:grid-cols-[11rem_1fr] md:gap-x-6">
                        <div className="hidden md:block" />
                        <div className="max-w-[64ch]">
                          <p className="text-body text-graphite">{entry.summary}</p>
                          {(entry.clients || entry.products) && (
                            <ul className="mt-5 flex flex-wrap gap-2" aria-label={entry.clients ? "Clients" : "Products"}>
                              {(entry.clients ?? entry.products)!.map((name) => (
                                <li key={name} className="rounded-full border-[1.5px] border-mist bg-fog px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink">
                                  {name}
                                </li>
                              ))}
                            </ul>
                          )}
                          {entry.caseStudies && entry.caseStudies.some((slug) => caseTitles[slug]) && (
                            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                              {entry.caseStudies
                                .filter((slug) => caseTitles[slug])
                                .map((slug) => (
                                  <Link key={slug} href={`/work/${slug}`} className="group/link inline-flex items-center gap-2 font-mono text-mono-label uppercase text-signal">
                                    <span className="underline decoration-signal/30 underline-offset-4 transition-colors group-hover/link:decoration-signal">{caseTitles[slug]}</span>
                                    <span aria-hidden="true" className="transition-transform group-hover/link:translate-x-1">→</span>
                                  </Link>
                                ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
