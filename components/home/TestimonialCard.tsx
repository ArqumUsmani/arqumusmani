"use client";

import { useId, useState } from "react";
import type { Testimonial } from "@/lib/testimonials";
import { cn } from "@/lib/cn";

/** Long recommendations open in place; short ones show whole. */
const LONG = 420;

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

const monthYear = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export function TestimonialCard({ testimonial: t }: { testimonial: Testimonial }) {
  const [open, setOpen] = useState(false);
  const textId = useId();
  const long = t.text.length > LONG;
  const role = [t.title, t.company].filter(Boolean).join(", ");

  return (
    <figure className="card-hairline flex flex-col p-6 md:p-8">
      <blockquote id={textId} className={cn("whitespace-pre-line text-body text-graphite", long && !open && "line-clamp-[8]")}>
        {t.text}
      </blockquote>
      {long && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={textId}
          onClick={() => setOpen((v) => !v)}
          className="pill-8 pill-border mt-4 inline-flex items-center self-start border-mist font-mono text-[11px] uppercase tracking-[0.08em] text-graphite transition-colors hover:border-ink hover:text-ink"
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}
      <figcaption className="mt-8 flex items-center gap-4">
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-ink font-display text-[13px] font-bold text-paper">
          {initials(t.name)}
        </span>
        <span className="min-w-0">
          <span className="block text-body-s font-medium text-ink">
            {t.linkedin ? (
              <a href={t.linkedin} target="_blank" rel="noreferrer" className="underline decoration-mist underline-offset-4 hover:decoration-ink">
                {t.name}
              </a>
            ) : (
              t.name
            )}
          </span>
          {role && <span className="block text-body-s text-ash">{role}</span>}
          {(t.relationship || t.date) && (
            <span className="mt-1 block font-mono text-[11px] uppercase leading-4 tracking-[0.08em] text-ash">
              {[t.relationship, t.date && monthYear(t.date)].filter(Boolean).join(" · ")}
            </span>
          )}
        </span>
      </figcaption>
    </figure>
  );
}
