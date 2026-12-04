import { MonoLabel } from "@/components/primitives/MonoLabel";

type Step = string | { title: string; items?: string[] };

/**
 * A process or system drawn as numbered steps joined by arrows: across on
 * desktop, stacked on phones. Shows how an NDA project works without a single
 * confidential screen. A step can carry a short list (several inputs feeding
 * one stage).
 */
export function Flow({ label, steps }: { label: string; steps: Step[] }) {
  return (
    <figure className="my-16" data-mdx-flow="">
      <MonoLabel as="figcaption" className="mb-6 text-graphite">
        {label}
      </MonoLabel>
      <ol className="grid gap-8 md:grid-flow-col md:auto-cols-fr">
        {steps.map((step, i) => {
          const { title, items } = typeof step === "string" ? { title: step, items: undefined } : step;
          const last = i === steps.length - 1;
          return (
            <li key={title} className="card-hairline relative flex flex-col p-6">
              <span className="font-mono text-mono-label text-signal">{String(i + 1).padStart(2, "0")}</span>
              <span className="mt-4 text-body-s font-medium text-ink">{title}</span>
              {items && (
                <ul className="mt-2 space-y-1">
                  {items.map((item) => (
                    <li key={item} className="text-body-s text-graphite">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {!last && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-8 left-1/2 grid h-8 w-8 -translate-x-1/2 place-items-center text-ash md:-right-8 md:bottom-auto md:left-auto md:top-1/2 md:-translate-y-1/2 md:translate-x-0"
                >
                  <span className="md:hidden">↓</span>
                  <span className="hidden md:inline">→</span>
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
