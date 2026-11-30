import { Reveal } from "@/components/primitives/Reveal";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  className?: string;
  aside?: React.ReactNode;
};

/** "(02) — Selected work" eyebrow + display title + optional lead. */
export function SectionHeading({ index, eyebrow, title, lead, className, aside }: SectionHeadingProps) {
  return (
    <div className={cn("grid gap-8 md:grid-cols-12 md:items-end", className)}>
      <div className="md:col-span-8">
        <Reveal>
          <p className="mb-6 flex items-center gap-3 font-mono text-mono-label uppercase text-ash">
            <span className="text-signal">({index})</span>
            <span className="h-[1.5px] w-8 bg-mist" aria-hidden="true" />
            {eyebrow}
          </p>
        </Reveal>
        <Reveal index={1}>
          <h2 className="max-w-[18ch] font-display text-display-l text-ink">{title}</h2>
        </Reveal>
      </div>
      {(lead || aside) && (
        <Reveal index={2} className="md:col-span-4">
          {lead && <p className="max-w-[42ch] text-body text-graphite">{lead}</p>}
          {aside}
        </Reveal>
      )}
    </div>
  );
}

/** End-of-section teaser that pulls the visitor into the next section. */
export function NextUp({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="group mt-20 flex items-center justify-between border-t-[1.5px] border-mist pt-6 font-mono text-mono-label uppercase text-ash transition-colors hover:text-ink md:mt-28"
    >
      <span>
        Next <span className="mx-2 text-mist">/</span>
        <span className="text-ink">{label}</span>
      </span>
      <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full border-[1.5px] border-mist transition-all duration-300 group-hover:translate-y-1 group-hover:border-signal group-hover:text-signal">
        ↓
      </span>
    </a>
  );
}
