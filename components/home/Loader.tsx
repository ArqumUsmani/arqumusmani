/**
 * Intro: a 0→100 counter that wipes away to reveal the hero (~1.4s).
 *
 * Pure CSS, deliberately: it plays even before hydration, can't get stuck
 * if JS fails, and never blocks the hero from rendering underneath (the
 * hero is the LCP element). The inline script hides it for the rest of the
 * session after the first view; reduced-motion visitors never see it.
 */
const SKIP_SCRIPT = `try{if(sessionStorage.getItem("au-intro")){document.documentElement.classList.add("intro-seen")}else{sessionStorage.setItem("au-intro","1")}}catch(e){}`;

export function Loader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SKIP_SCRIPT }} />
      <style>{`
        @property --intro-n { syntax: "<integer>"; initial-value: 0; inherits: false; }
        .intro { animation: intro-out 0.7s cubic-bezier(0.76,0,0.24,1) 1.15s forwards; }
        .intro-count { animation: intro-count 1.05s cubic-bezier(0.65,0,0.35,1) forwards; counter-reset: n var(--intro-n); }
        .intro-count::after { content: counter(n); }
        .intro-bar { animation: intro-bar 1.05s cubic-bezier(0.65,0,0.35,1) forwards; }
        @keyframes intro-count { to { --intro-n: 100; } }
        @keyframes intro-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes intro-out { to { clip-path: inset(0 0 100% 0); visibility: hidden; } }
        html.intro-seen .intro { display: none; }
        @media (prefers-reduced-motion: reduce) { .intro { display: none; } }
      `}</style>
      <div
        aria-hidden="true"
        className="intro pointer-events-none fixed inset-0 z-[300] flex flex-col justify-between bg-paper p-6 [clip-path:inset(0)] md:p-10"
      >
        <div className="flex items-center justify-between font-mono text-mono-label uppercase text-ash">
          <span>Arqum Usmani</span>
          <span>Portfolio · {new Date().getFullYear()}</span>
        </div>
        <div>
          <p className="intro-count font-display text-[clamp(6rem,22vw,20rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-ink tabular-nums" />
          <div className="mt-6 h-[1.5px] w-full bg-mist">
            <div className="intro-bar h-[1.5px] origin-left bg-signal" />
          </div>
          <p className="mt-4 font-mono text-mono-label uppercase text-ash">Designing it. Building it. Shipping it.</p>
        </div>
      </div>
    </>
  );
}
