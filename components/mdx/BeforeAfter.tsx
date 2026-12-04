import { MonoLabel } from "@/components/primitives/MonoLabel";

/**
 * The change a project made, side by side: how it worked before, and after.
 * Written from the case study's own text, so NDA work can show its impact
 * without showing its screens.
 */
export function BeforeAfter({ label = "Before and after", before, after }: { label?: string; before: string[]; after: string[] }) {
  return (
    <figure className="my-16" data-mdx-before-after="">
      <MonoLabel as="figcaption" className="mb-6 text-graphite">
        {label}
      </MonoLabel>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[var(--radius-xl)] border-[1px] border-mist bg-paper p-6 md:p-8">
          <p className="font-mono text-mono-label uppercase text-graphite">Before</p>
          <ul className="mt-4 space-y-2">
            {before.map((line) => (
              <li key={line} className="relative pl-4 text-body-s text-graphite before:absolute before:left-0 before:top-[0.65em] before:h-1 before:w-1 before:rounded-full before:bg-ash">
                {line}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[var(--radius-xl)] border-[1px] border-signal/40 bg-fog p-6 md:p-8">
          <p className="font-mono text-mono-label uppercase text-signal">After</p>
          <ul className="mt-4 space-y-2">
            {after.map((line) => (
              <li key={line} className="relative pl-4 text-body-s text-ink before:absolute before:left-0 before:top-[0.65em] before:h-1 before:w-1 before:rounded-full before:bg-signal">
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  );
}
