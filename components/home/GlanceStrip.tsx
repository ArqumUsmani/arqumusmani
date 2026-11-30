import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/primitives/Reveal";
import { CountUp } from "@/components/home/CountUp";

export type GlanceStat = { value: number; suffix?: string; label: string; detail: string };

/** Five-second read: the numbers a hiring manager scans for first. */
export function GlanceStrip({ stats }: { stats: GlanceStat[] }) {
  return (
    <section aria-label="At a glance" className="relative border-y-[1.5px] border-mist bg-fog/40">
      <Container>
        <dl className="grid grid-cols-2 divide-mist md:grid-cols-4 md:divide-x-[1.5px]">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} index={i} className="border-mist py-8 md:px-8 md:py-10 md:first:pl-0 [&:nth-child(-n+2)]:border-b-[1.5px] md:[&:nth-child(-n+2)]:border-b-0">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <p className="font-display text-display-l leading-none text-ink">
                  <CountUp to={stat.value} />
                  <span className="text-signal">{stat.suffix}</span>
                </p>
                <p className="mt-3 font-mono text-mono-label uppercase text-ink">{stat.label}</p>
                <p className="mt-1 text-body-s text-ash">{stat.detail}</p>
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
