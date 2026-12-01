/** Shown on blog pages while the blog (or a post) isn't public yet. Dev-only in practice. */
export function DraftBanner() {
  return (
    <p className="mb-10 pill-8 pill-border pill-icon-start [--pill-icon:6px] inline-flex items-center gap-2 border-signal font-mono text-[11px] uppercase tracking-[0.08em] text-signal">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal" />
      Not live · visible in development only · set features.blog in lib/site-config.ts to launch
    </p>
  );
}
