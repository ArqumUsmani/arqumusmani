/** Shown on blog pages while the blog (or a post) isn't public yet. Dev-only in practice. */
export function DraftBanner() {
  return (
    <p className="mb-10 inline-flex items-center gap-2 rounded-full border-[1.5px] border-signal px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-signal">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal" />
      Not live · visible in development only · set features.blog in lib/site-config.ts to launch
    </p>
  );
}
