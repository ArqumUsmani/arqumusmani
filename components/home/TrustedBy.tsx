import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/primitives/Reveal";

/**
 * Client names as typographic wordmarks wired into a central node — names
 * only, never logos: most of this work is under NDA, and a company's mark
 * implies an endorsement a name doesn't.
 */
const CLIENTS = [
  { name: "PSO", note: "Energy" },
  { name: "Pfizer", note: "Pharma" },
  { name: "Engro Polymer", note: "Manufacturing" },
  { name: "Byco", note: "Petroleum" },
  { name: "Tapal", note: "FMCG" },
  { name: "CDC", note: "Finance" },
  { name: "Stella", note: "Healthcare" },
  { name: "CloudFruit", note: "AI & SaaS" },
  { name: "Enwage", note: "HCM" },
];

export function TrustedBy() {
  const left = CLIENTS.slice(0, 5);
  const right = CLIENTS.slice(5);

  return (
    <section aria-labelledby="trusted-heading" className="relative py-20 md:py-28">
      <Container>
        <Reveal>
          <p id="trusted-heading" className="text-center font-mono text-mono-label uppercase text-ash">
            Products designed for teams at
          </p>
        </Reveal>

        {/* Mobile: simple wrapped list. Desktop: the node network. */}
        <ul className="mt-10 flex flex-wrap justify-center gap-2 md:hidden">
          {CLIENTS.map((client) => (
            <li key={client.name} className="rounded-full border-[1.5px] border-mist px-4 py-2 font-display text-body font-medium text-graphite">
              {client.name}
            </li>
          ))}
        </ul>

        <Reveal index={1} className="relative mt-14 hidden md:block">
          <div className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-10">
            <ul className="flex flex-col items-end gap-3">
              {left.map((client, i) => (
                <Node key={client.name} {...client} side="left" delay={i} />
              ))}
            </ul>

            <div className="relative grid h-40 w-40 place-items-center">
              <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full border-[1.5px] border-signal/30 [animation-duration:3s]" />
              <span aria-hidden="true" className="absolute inset-4 rounded-full border-[1.5px] border-mist" />
              <span className="relative grid h-24 w-24 place-items-center rounded-full bg-signal font-display text-display-m font-semibold text-paper">AU</span>
            </div>

            <ul className="flex flex-col items-start gap-3">
              {right.map((client, i) => (
                <Node key={client.name} {...client} side="right" delay={i} />
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function Node({ name, note, side, delay }: { name: string; note: string; side: "left" | "right"; delay: number }) {
  return (
    <li className={`group flex items-center gap-4 ${side === "left" ? "flex-row" : "flex-row-reverse"}`}>
      <span className="flex items-baseline gap-3 rounded-full border-[1.5px] border-mist bg-fog px-5 py-2.5 transition-colors duration-300 group-hover:border-signal">
        <span className="font-display text-body-l font-medium text-ink">{name}</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ash">{note}</span>
      </span>
      <span aria-hidden="true" className="relative h-[1.5px] w-[clamp(40px,8vw,140px)] overflow-hidden bg-mist">
        <span
          className={`absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-signal to-transparent ${side === "left" ? "animate-[pulse-right_2.8s_linear_infinite]" : "animate-[pulse-left_2.8s_linear_infinite]"}`}
          style={{ animationDelay: `${delay * 0.45}s` }}
        />
      </span>
    </li>
  );
}
