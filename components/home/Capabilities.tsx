import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { PeacockEye } from "@/components/art/PeacockEye";
import { CAPABILITIES, CLIENTS } from "@/data/about";

export function Capabilities() {
  return (
    <section id="capabilities" className="relative border-t-[1.5px] border-mist py-24 md:py-32">
      <Container>
        <SectionHeading
          index="02"
          eyebrow="What I bring"
          title={
            <>
              One hire. <PeacockEye className="mx-[0.04em] h-[0.95em] align-[-0.18em]" /> <span className="text-ash">Design</span> and{" "}
              <span className="text-signal">code.</span>
            </>
          }
          lead="I design the product and build the front-end, so what gets designed is what ships."
          aside={
            <p className="mt-5 font-mono text-mono-label uppercase text-signal">
              <span aria-hidden="true">↖</span> Psst: poke the feather.
            </p>
          }
        />

        <div className="mt-14 grid gap-4 md:mt-16 md:grid-cols-3">
          {CAPABILITIES.map((cap, i) => (
            <Reveal key={cap.id} index={i} className="h-full">
              <article className="card-hairline group relative flex h-full flex-col overflow-hidden p-7 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-signal/50 md:p-8">
                <p className="font-mono text-mono-label text-signal">0{i + 1}</p>
                <h3 className="mt-8 font-display text-[1.75rem] font-medium leading-tight tracking-[-0.02em] text-ink">{cap.title}</h3>
                <p className="mt-3 text-body-s text-graphite">{cap.lead}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                  {cap.tags.map((tag) => (
                    <li key={tag} className="pill-7 inline-flex items-center bg-paper font-mono text-[11px] uppercase tracking-[0.06em] text-graphite">
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 md:mt-20">
          <p className="text-center font-mono text-mono-label uppercase text-ash">Products designed for teams at</p>
          <ul className="mx-auto mt-6 flex max-w-[64rem] flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {CLIENTS.map((name) => (
              <li key={name} className="font-display text-[1.375rem] font-semibold tracking-[-0.02em] text-ash/70 transition-colors duration-300 hover:text-ink">
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
