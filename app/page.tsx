import { Container } from "@/components/primitives/Container";
import { SectionHeading, NextUp } from "@/components/primitives/SectionHeading";
import { Loader } from "@/components/home/Loader";
import { Hero } from "@/components/home/Hero";
import { GlanceStrip, type GlanceStat } from "@/components/home/GlanceStrip";
import { TrustedBy } from "@/components/home/TrustedBy";
import { WorkRail } from "@/components/home/WorkRail";
import { MoreWork } from "@/components/home/MoreWork";
import { Capabilities } from "@/components/home/Capabilities";
import { Journey } from "@/components/home/Journey";
import { Recognition } from "@/components/home/Recognition";
import { Interests } from "@/components/home/Interests";
import { WorkWithMe } from "@/components/home/WorkWithMe";
import { Contact } from "@/components/home/Contact";
import { SectionRail } from "@/components/home/SectionRail";
import { CommandMenu } from "@/components/home/CommandMenu";
import { JsonLd } from "@/components/JsonLd";
import { personJsonLd } from "@/lib/json-ld";
import { getAllProjects } from "@/lib/content/projects";
import { DOMAINS } from "@/lib/content/schema";
import { EXPERIENCE_YEARS } from "@/lib/site-config";
import { PROFESSIONAL_START_YEAR } from "@/data/career";

export default async function HomePage() {
  const projects = await getAllProjects();
  const flagships = projects.filter((p) => p.flagship);
  const others = projects.filter((p) => !p.flagship);

  const fanCards = flagships.map((p) => ({ id: p.id, title: p.title, href: p.href!, cover: p.cover! }));
  const caseTitles = Object.fromEntries(flagships.map((p) => [p.id, p.title]));

  const stats: GlanceStat[] = [
    { value: EXPERIENCE_YEARS, suffix: "+", label: "Years", detail: `Designing & shipping since ${PROFESSIONAL_START_YEAR}` },
    { value: projects.length, suffix: "+", label: "Projects", detail: "Web, mobile, kiosks & IoT" },
    { value: DOMAINS.length, label: "Industries", detail: "Healthcare to heavy industry" },
    { value: 2, suffix: "-in-1", label: "Design + code", detail: "Figma to production front-end" },
  ];

  return (
    <>
      <JsonLd data={personJsonLd()} />
      <Loader />
      <SectionRail />
      <CommandMenu />

      <Hero cards={fanCards} years={EXPERIENCE_YEARS} />
      <GlanceStrip stats={stats} />
      <TrustedBy />

      <section id="work" className="relative border-t-[1.5px] border-mist pt-24 md:pt-36">
        <Container>
          <SectionHeading
            index="02"
            eyebrow="Selected work"
            title={
              <>
                Complex systems, <span className="text-signal">made simple.</span>
              </>
            }
            lead="Most of my work is under NDA, so these case studies show the problem, my role and the thinking. I'm happy to walk through the real screens on a call."
          />
        </Container>
        <div className="mt-14 md:mt-16">
          <WorkRail projects={flagships} moreCount={others.length} />
        </div>
        <Container>
          <div id="more-work" className="pt-24 md:pt-32">
            <p className="font-mono text-mono-label uppercase text-ash">More projects</p>
            <h3 className="mt-4 max-w-[24ch] font-display text-display-m text-ink">Enterprise systems, IoT, healthcare and the web.</h3>
            <div className="mt-10">
              <MoreWork projects={others} />
            </div>
          </div>
          <NextUp href="#capabilities" label="What I bring" />
        </Container>
      </section>

      <Capabilities />
      <Journey caseTitles={caseTitles} />
      <Recognition />
      <Interests years={EXPERIENCE_YEARS} />
      <WorkWithMe />
      <Contact />
    </>
  );
}
