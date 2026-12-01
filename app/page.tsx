import Link from "next/link";
import { Container } from "@/components/primitives/Container";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { Hero } from "@/components/home/Hero";
import { Capabilities } from "@/components/home/Capabilities";
import { Journey } from "@/components/home/Journey";
import { WorkGrid } from "@/components/home/WorkGrid";
import { Interests } from "@/components/home/Interests";
import { Contact } from "@/components/home/Contact";
import { CommandMenu } from "@/components/home/CommandMenu";
import { JsonLd } from "@/components/JsonLd";
import { personJsonLd } from "@/lib/json-ld";
import { getAllProjects } from "@/lib/content/projects";
import { EXPERIENCE_YEARS } from "@/lib/site-config";

export default async function HomePage() {
  const projects = await getAllProjects();
  const flagships = projects.filter((p) => p.flagship);
  const caseTitles = Object.fromEntries(flagships.map((p) => [p.id, p.title]));

  return (
    <>
      <JsonLd data={personJsonLd()} />
      <CommandMenu />

      <Hero years={EXPERIENCE_YEARS} />
      <Capabilities />
      <Journey caseTitles={caseTitles} />

      <section id="work" className="relative border-t-[1.5px] border-mist py-24 md:py-32">
        <Container>
          <SectionHeading
            index="04"
            eyebrow="Selected work"
            title={
              <>
                Complex systems, <span className="text-signal">made simple.</span>
              </>
            }
            lead="Most of this work is under NDA. Happy to walk through the real screens on a call."
          />
          <div className="mt-14 md:mt-16">
            <WorkGrid projects={flagships} />
          </div>
          <div className="mt-14 flex justify-center">
            <Link
              href="/work"
              className="group pill-11 pill-border pill-icon-end [--pill-icon:0.6em] inline-flex items-center gap-2 border-mist font-mono text-mono-label uppercase text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              All {projects.length} projects <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </Container>
      </section>

      <Interests />
      <Contact />
    </>
  );
}
