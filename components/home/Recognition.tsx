import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/primitives/Reveal";
import { RotatingBadge } from "@/components/home/RotatingBadge";
import { RECOGNITION } from "@/data/about";

export function Recognition() {
  return (
    <section aria-labelledby="recognition-heading" className="relative pb-24 md:pb-32">
      <Container>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal className="card-hairline relative flex flex-col justify-between overflow-hidden p-7 md:p-9">
            <h2 id="recognition-heading" className="font-mono text-mono-label uppercase text-ash">
              Recognition
            </h2>
            <RotatingBadge id="recognition" text="Employee of the month · 2022 · " center="★" className="mt-10 h-32 w-32" />
          </Reveal>
          {RECOGNITION.map((item, i) => (
            <Reveal key={item.id} index={i + 1}>
              <article className="card-hairline group flex h-full flex-col justify-between p-7 transition-colors duration-500 hover:border-signal md:p-9">
                <p className="font-mono text-mono-label uppercase text-signal">{item.kicker}</p>
                <div className="mt-12">
                  <h3 className="font-display text-display-m text-ink">{item.title}</h3>
                  <p className="mt-3 text-body-s text-graphite">{item.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
