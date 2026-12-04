"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ProjectSummary } from "@/lib/content/projects";
import { cn } from "@/lib/cn";

/** Every other project, filterable by domain. Live sites link out; NDA work says so. */
export function MoreWork({ projects }: { projects: ProjectSummary[] }) {
  const reduceMotion = useReducedMotion();
  const domains = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.domain)))], [projects]);
  const [active, setActive] = useState("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.domain === active);

  return (
    <div>
      <div role="group" aria-label="Filter projects by domain" className="flex flex-wrap gap-2">
        {domains.map((domain) => (
          <button
            key={domain}
            type="button"
            aria-pressed={active === domain}
            onClick={() => setActive(domain)}
            className={cn(
              "pill-10 pill-border inline-flex items-center font-mono text-mono-label uppercase transition-colors duration-200",
              active === domain ? "border-signal bg-signal text-paper" : "border-mist text-graphite hover:border-ink hover:text-ink",
            )}
          >
            {domain}
            <span className={cn("ml-2", active !== domain && "opacity-60")}>{domain === "All" ? projects.length : projects.filter((p) => p.domain === domain).length}</span>
          </button>
        ))}
      </div>

      <ul className="mt-10 border-t-[1px] border-mist">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((project) => (
            <motion.li
              key={project.id}
              layout={!reduceMotion}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.3 }}
              className="border-b-[1px] border-mist"
            >
              <Row project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

function Row({ project }: { project: ProjectSummary }) {
  const body = (
    <div className="grid gap-2 py-6 md:grid-cols-12 md:items-baseline md:gap-6">
      <p className="font-display text-body-l font-medium text-ink transition-colors duration-200 group-hover:text-signal md:col-span-4">{project.title}</p>
      <p className="text-body-s text-graphite md:col-span-5">{project.summary}</p>
      <p className="font-mono text-mono-label uppercase text-ash md:col-span-2">
        {project.via === project.client ? project.platform : project.via} · {project.period}
      </p>
      <p className="font-mono text-mono-label uppercase md:col-span-1 md:text-right">
        {project.liveUrl ? <span className="text-signal">Live ↗</span> : project.nda ? <span className="text-ash">NDA</span> : <span className="text-ash">—</span>}
      </p>
    </div>
  );

  if (project.liveUrl) {
    return (
      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="group block" data-cursor="Visit">
        {body}
      </a>
    );
  }
  return <div className="group">{body}</div>;
}
