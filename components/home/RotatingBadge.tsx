import { cn } from "@/lib/cn";

/** Circular text that slowly spins around an accent dot. */
export function RotatingBadge({
  id,
  text,
  className,
  center = "↓",
}: {
  /** Unique per page — names the SVG text path. */
  id: string;
  text: string;
  className?: string;
  center?: React.ReactNode;
}) {
  return (
    <div aria-hidden="true" className={cn("relative h-28 w-28", className)}>
      <svg viewBox="0 0 100 100" className="h-full w-full animate-spin-slow">
        <defs>
          <path id={`badge-${id}`} d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-ash font-mono text-[8.5px] uppercase">
          {/* textLength = circumference (2π·38), so the phrase always closes the loop exactly. Keep it ~30 chars. */}
          <textPath href={`#badge-${id}`} textLength="238" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto grid h-11 w-11 place-items-center rounded-full bg-signal text-body font-semibold text-paper">{center}</span>
    </div>
  );
}
