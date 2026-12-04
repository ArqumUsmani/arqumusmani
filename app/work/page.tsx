import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/primitives/Reveal";
import { MoreWork } from "@/components/home/MoreWork";
import { getAllProjects } from "@/lib/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies and projects by Arqum Usmani across healthcare, industrial IoT, enterprise HCM and AI — designed and built.",
  alternates: {
    canonical: "/work",
  },
};

export default async function WorkPage() {
  const projects = await getAllProjects();
  const flagships = projects.filter((p) => p.flagship);
  const others = projects.filter((p) => !p.flagship);

  return (
    <section className="pb-24 pt-32 md:pb-36 md:pt-44">
      <Container>
        <Reveal inView={false}>
          <p className="mb-6 font-mono text-mono-label uppercase text-ash">Work · {projects.length} projects</p>
          <h1 className="max-w-[16ch] font-display text-display-xl text-ink">
            Complex systems, <span className="text-signal">made simple.</span>
          </h1>
          <p className="mt-8 max-w-[58ch] text-body-l text-graphite">
            Most of this work is under NDA, so the case studies cover the problem, my role and the thinking, with visuals redrawn. I&rsquo;m
            happy to walk through the real screens on a call.
          </p>
        </Reveal>

        <ul className="mt-16 grid gap-x-6 gap-y-14 md:mt-24 md:grid-cols-2">
          {flagships.map((project, i) => (
            <li key={project.id}>
              <Reveal index={i % 2}>
                <Link href={project.href!} data-cursor="View" className="group block">
                  <div className="relative overflow-hidden rounded-[var(--radius-xl)] border-[1px] border-mist bg-fog">
                    {project.cover && (
                      <Image
                        src={project.cover}
                        alt={project.coverAlt ?? ""}
                        width={1600}
                        height={1000}
                        unoptimized
                        className="aspect-[16/10] h-auto w-full object-cover transition-transform duration-[1.2s] ease-signature group-hover:scale-[1.04]"
                      />
                    )}
                    {/* 8px in from the card's outer edge (less its 1px border); 24 - 8 = 16 = the badge's radius, so the corners nest. */}
                    <span className="absolute left-[calc(0.5rem-1px)] top-[calc(0.5rem-1px)] pill-8 flex items-center bg-paper/80 font-mono text-[11px] uppercase tracking-[0.08em] text-ink backdrop-blur">
                      {project.domain}
                    </span>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-6">
                    <div>
                      <h2 className="font-display text-display-m text-ink transition-colors group-hover:text-signal">{project.title}</h2>
                      <p className="mt-2 font-mono text-mono-label uppercase text-ash">
                        {project.client} / {project.period} {project.nda && "/ NDA"}
                      </p>
                    </div>
                    <span aria-hidden="true" className="mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-full border-[1px] border-mist transition-all duration-300 group-hover:-rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-paper">
                      →
                    </span>
                  </div>
                  <p className="mt-4 max-w-[60ch] text-body-s text-graphite">{project.summary}</p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-28 md:mt-36">
          <p className="font-mono text-mono-label uppercase text-ash">More projects</p>
          <h2 className="mt-4 max-w-[24ch] font-display text-display-m text-ink">Enterprise systems, IoT, healthcare and the web.</h2>
          <div className="mt-10">
            <MoreWork projects={others} />
          </div>
        </div>
      </Container>
    </section>
  );
}
