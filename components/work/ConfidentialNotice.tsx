export function ConfidentialNotice() {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-mist px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ash" data-confidential-notice="">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ash" />
      Under NDA · visuals redrawn · details on request
    </p>
  );
}
