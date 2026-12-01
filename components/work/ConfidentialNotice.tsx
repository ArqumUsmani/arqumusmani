export function ConfidentialNotice() {
  return (
    <p className="pill-8 pill-border pill-icon-start [--pill-icon:6px] inline-flex items-center gap-2 border-mist font-mono text-[11px] uppercase tracking-[0.08em] text-ash" data-confidential-notice="">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ash" />
      Under NDA · visuals redrawn · details on request
    </p>
  );
}
