import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/primitives/Reveal";
import type { ProjectSummary } from "@/lib/content/projects";

/** Flagship case studies as a calm grid: cover, title, one line of meta. */
export function WorkGrid({ projects }: { projects: ProjectSummary[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, i) => (
        <li key={project.id}>
          <Reveal index={i % 3}>
            <Link href={project.href!} data-cursor="View" className="group block">
              <div className="relative overflow-hidden rounded-[var(--radius-xl)] border-[1.5px] border-mist bg-fog transition-colors duration-500 group-hover:border-signal/50">
                {project.cover && (
                  <Image
                    src={project.cover}
                    alt=""
                    width={1600}
                    height={1000}
                    unoptimized
                    className="aspect-[16/11] h-auto w-full object-cover transition-transform duration-[1.2s] ease-signature group-hover:scale-[1.04]"
                  />
                )}
                {/* Concentric with the card corner: inset = (24 - 1.5 border) - 14 badge radius. */}
                <span className="absolute left-[8.5px] top-[8.5px] flex h-7 items-center rounded-full bg-paper/90 px-3 font-mono text-[11px] uppercase tracking-[0.06em] text-ink">
                  {project.nda ? "NDA" : "Live"}
                </span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-[1.5rem] font-medium leading-tight tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-signal">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-mono-label uppercase text-ash">
                    {project.domain} <span className="text-mist">/</span> {project.period}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-[1.5px] border-mist text-ink transition-all duration-300 group-hover:-rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-paper"
                >
                  →
                </span>
              </div>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
