import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionHeading, NextUp } from "@/components/primitives/SectionHeading";
import { CAPABILITIES, PROCESS, TOOLS } from "@/data/about";

export function Capabilities() {
  return (
    <section id="capabilities" className="relative border-t-[1.5px] border-mist py-24 md:py-36">
      <Container>
        <SectionHeading
          index="02"
          eyebrow="What I bring"
          title={
            <>
              One hire. <span className="text-ash">Design</span> and <span className="text-signal">code.</span>
            </>
          }
          lead="Most teams hire a designer, then a front-end developer to interpret the designs. I do both, so what gets designed is what ships."
        />

        <div className="mt-16 grid gap-4 md:mt-20 md:grid-cols-3">
          {CAPABILITIES.map((cap, i) => (
            <Reveal key={cap.id} index={i} className="h-full">
              <article className="card-hairline group relative flex h-full flex-col overflow-hidden p-7 transition-colors duration-500 hover:border-ash md:p-9">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[1.5px] origin-left scale-x-0 bg-signal transition-transform duration-700 ease-signature group-hover:scale-x-100" />
                <p className="font-mono text-mono-label text-ash">0{i + 1}</p>
                <h3 className="mt-10 font-display text-display-m text-ink">{cap.title}</h3>
                <p className="mt-3 text-body-s text-graphite">{cap.lead}</p>
                <ul className="mt-8 space-y-2.5 border-t-[1.5px] border-mist pt-6">
                  {cap.items.map((item) => (
                    <li key={item} className="flex gap-3 text-body-s text-graphite">
                      <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-signal" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 md:mt-32">
          <Reveal>
            <p className="font-mono text-mono-label uppercase text-ash">How I work</p>
          </Reveal>
          <ol className="mt-8 grid gap-[1.5px] overflow-hidden rounded-[var(--radius-xl)] border-[1.5px] border-mist bg-mist sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step, i) => (
              <li key={step.step} className="group bg-paper transition-colors duration-300 hover:bg-fog">
                <Reveal index={i} className="h-full p-7 md:p-8">
                  <p className="font-display text-display-l leading-none text-mist transition-colors duration-300 group-hover:text-signal">{step.step}</p>
                  <h3 className="mt-6 font-display text-body-l font-medium text-ink">{step.title}</h3>
                  <p className="mt-2 text-body-s text-graphite">{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>

      <div className="mt-24 overflow-hidden border-y-[1.5px] border-mist py-6 md:mt-32" aria-label="Tools I use">
        <div className="flex w-max animate-marquee gap-12 pr-12 hover:[animation-play-state:paused]">
          {[...TOOLS, ...TOOLS].map((tool, i) => (
            <span key={`${tool}-${i}`} aria-hidden={i >= TOOLS.length} className="flex items-center gap-12 whitespace-nowrap font-display text-display-m text-graphite">
              {tool}
              <span aria-hidden="true" className="text-signal">✦</span>
            </span>
          ))}
        </div>
      </div>

      <Container>
        <NextUp href="#journey" label="The journey so far" />
      </Container>
    </section>
  );
}
