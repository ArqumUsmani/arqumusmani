"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Skipped entirely under prefers-reduced-motion: smoothing is a motion
// effect, and native scroll is the correct fallback, not just a degraded one.
//
// Lenis drives its own requestAnimationFrame loop (not GSAP's ticker — that
// coupling was implicated in an earlier scroll-stall bug). ScrollTrigger is
// just a passive listener on Lenis's scroll event so components like
// SplitText stay in sync with the smoothed position.
export function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      duration: 0.7,
      easing: (t: number) => 1 - Math.pow(1 - t, 2),
      wheelMultiplier: 1,
    });

    // Same-page #anchor links (nav, section rail, "Next" teasers) glide via
    // Lenis instead of jumping. Captured before Next's <Link> handler so the
    // browser's instant jump never happens; the URL hash is still updated.
    function onAnchorClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[href*='#']");
      if (!link) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      event.preventDefault();
      event.stopPropagation();
      lenis.scrollTo(target, { offset: url.hash === "#top" ? 0 : -88, duration: 1.2 });
      history.replaceState(null, "", url.hash);
    }
    document.addEventListener("click", onAnchorClick, true);

    lenis.on("scroll", ScrollTrigger.update);

    let frameId: number;
    function raf(time: number) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }
    frameId = requestAnimationFrame(raf);

    // Lenis measures the page's scrollable height once on init. Content
    // that restructures the DOM after that — fonts finishing load,
    // SplitText wrapping every character in its own element, images
    // resolving their intrinsic size — changes the real document height
    // without Lenis knowing, so its cached bounds go stale and it can clamp
    // scrolling short of the actual bottom (e.g. About never quite reaching
    // the footer). Watching <body>, not <html>, is what actually catches
    // that: <html> is pinned to `h-full` (100% of the viewport) in the root
    // layout, so its own box never grows no matter how tall the content
    // gets — a ResizeObserver on it only ever fires on real viewport
    // resizes. <body> uses `min-h-full` instead, so its box genuinely grows
    // with content, and re-measuring on every change keeps Lenis (and
    // ScrollTrigger's own trigger positions) honest.
    const resizeObserver = new ResizeObserver(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    });
    resizeObserver.observe(document.body);

    return () => {
      document.removeEventListener("click", onAnchorClick, true);
      resizeObserver.disconnect();
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, []);

  return null;
}
