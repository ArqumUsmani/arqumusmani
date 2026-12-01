import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import type { GithubProject } from "@/lib/github";
import { SITE_CONFIG } from "@/lib/site-config";

const monthYear = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

const LINK =
  "pill-10 pill-icon-end [--pill-icon:0.6em] inline-flex items-center gap-2 font-mono text-mono-label uppercase transition-colors duration-300";

/**
 * Websites published from GitHub, newest first (lib/github.ts). New repos with
 * a Website set appear here on their own; nothing in this codebase changes.
 */
export function RecentProjects({ projects, index }: { projects: GithubProject[]; index: string }) {
  return (
    <section id="projects" className="relative border-t-[1px] border-mist py-24 md:py-32">
      <Container>
        <SectionHeading
          index={index}
          eyebrow="Recent projects"
          title={
            <>
              Shipped lately, <span className="text-signal">live now.</span>
            </>
          }
          lead="Straight from my GitHub: every site I publish lands here on its own."
        />

        {projects.length > 0 ? (
          <ul className="mt-14 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <li key={project.id}>
                <Reveal index={i} className="h-full">
                  <article className="card-hairline flex h-full flex-col p-6 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-signal/50 md:p-8">
                    <p className="font-mono text-mono-label uppercase text-ash">
                      {project.language && (
                        <>
                          {project.language} <span className="text-mist">/</span>{" "}
                        </>
                      )}
                      <time dateTime={project.createdAt}>{monthYear(project.createdAt)}</time>
                    </p>
                    <h3 className="mt-8 font-display text-[1.75rem] font-medium leading-8 tracking-[-0.02em] text-ink">{project.title}</h3>
                    {project.description && <p className="mt-4 text-body-s text-graphite">{project.description}</p>}
                    <div className="mt-auto flex flex-wrap gap-2 pt-8">
                      {project.siteUrl && (
                        <a
                          href={project.siteUrl}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="Visit"
                          className={`${LINK} bg-ink text-paper hover:bg-signal`}
                        >
                          Visit site <span aria-hidden="true">↗</span>
                          <span className="sr-only">: {project.title} (opens in a new tab)</span>
                        </a>
                      )}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`${LINK} pill-border border-mist text-graphite hover:border-ink hover:text-ink`}
                      >
                        Code <span aria-hidden="true">↗</span>
                        <span className="sr-only">: {project.title} on GitHub (opens in a new tab)</span>
                      </a>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        ) : null}

        <Reveal className="mt-8 flex justify-center">
          <a
            href={SITE_CONFIG.social.github}
            target="_blank"
            rel="noreferrer"
            className={`${LINK} pill-border border-mist text-graphite hover:border-ink hover:text-ink`}
          >
            Everything on GitHub <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
