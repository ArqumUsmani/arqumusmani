import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { Button } from "@/components/primitives/Button";
import { ENGAGEMENTS } from "@/data/about";
import { bookingHref } from "@/lib/site-config";
import { cn } from "@/lib/cn";

const PROMISES = [
  "Senior judgement, not just pixels: I push back when a requirement makes the product worse",
  "Files developers can build from: states, edge cases and specs included",
  "Async-first and over-communicative, built for remote teams",
  "Design and front-end from one person, with no handoff gaps",
];

export function WorkWithMe() {
  return (
    <section id="hire" className="relative border-t-[1.5px] border-mist py-24 md:py-36">
      <Container>
        <SectionHeading
          index="06"
          eyebrow="Work with me"
          title={
            <>
              Three ways to <span className="text-signal">work together.</span>
            </>
          }
          lead="I take on a small amount of work so every project gets senior attention. Most engagements start with a 20-minute call."
        />

        <div className="mt-16 grid gap-4 md:mt-20 lg:grid-cols-3">
          {ENGAGEMENTS.map((engagement, i) => {
            const primary = i === 0;
            return (
              <Reveal key={engagement.id} index={i} className="h-full">
                <article
                  className={cn(
                    "relative flex h-full flex-col rounded-[var(--radius-xl)] border-[1.5px] p-7 md:p-9",
                    primary ? "border-signal bg-signal text-paper" : "border-mist bg-fog text-ink",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <p className={cn("font-mono text-mono-label uppercase", primary ? "text-paper/70" : "text-ash")}>0{i + 1}</p>
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em]",
                        primary ? "bg-paper text-signal" : "border-[1.5px] border-mist text-graphite",
                      )}
                    >
                      {engagement.tag}
                    </span>
                  </div>
                  <h3 className="mt-12 font-display text-display-m">{engagement.title}</h3>
                  <p className={cn("mt-4 text-body-s", primary ? "text-paper/80" : "text-graphite")}>{engagement.body}</p>
                  <ul className={cn("mt-8 space-y-2.5 border-t-[1.5px] pt-6", primary ? "border-paper/20" : "border-mist")}>
                    {engagement.points.map((point) => (
                      <li key={point} className={cn("flex gap-3 text-body-s", primary ? "text-paper" : "text-graphite")}>
                        <span aria-hidden="true">→</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-20 grid gap-10 md:mt-28 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="font-mono text-mono-label uppercase text-ash">What you get</p>
            <p className="mt-4 font-display text-display-m text-ink">The care of an agency, the speed of one person.</p>
          </Reveal>
          <ul className="md:col-span-7">
            {PROMISES.map((promise, i) => (
              <li key={promise} className="border-b-[1.5px] border-mist first:border-t-[1.5px]">
                <Reveal index={i} className="flex gap-5 py-5">
                  <span className="font-mono text-mono-label text-signal">0{i + 1}</span>
                  <span className="text-body text-graphite">{promise}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal className="mt-14 flex flex-wrap gap-3">
          <Button href={bookingHref()} size="lg" magnetic event="cta_book_call" icon="arrow-up-right">
            Book a 20-min intro call
          </Button>
          <Button href="#contact" variant="ghost" size="lg">
            Other ways to reach me
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
