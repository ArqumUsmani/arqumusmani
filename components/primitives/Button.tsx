"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/cn";
import { track } from "@/lib/track";

type Variant = "primary" | "ghost" | "quiet";
type Size = "md" | "lg";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Magnetic pull toward the cursor (desktop only). */
  magnetic?: boolean;
  /** PostHog event name fired on click. */
  event?: string;
  external?: boolean;
  download?: boolean;
  icon?: "arrow" | "arrow-up-right" | "download" | "none";
  ariaLabel?: string;
};

const VARIANTS: Record<Variant, string> = {
  primary: "bg-signal text-paper hover:bg-ink",
  ghost: "pill-border border-mist text-ink hover:border-ink hover:bg-ink hover:text-paper",
  quiet: "text-graphite hover:text-ink",
};

const SIZES: Record<Size, string> = {
  md: "pill-12 text-mono-label",
  lg: "pill-14 text-mono-label md:pill-16",
};

function Icon({ kind }: { kind: NonNullable<ButtonProps["icon"]> }) {
  if (kind === "none") return null;
  const paths = {
    arrow: "M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5",
    "arrow-up-right": "M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5",
    download: "M7 2V10M7 10L3.5 6.5M7 10L10.5 6.5M2.5 12H11.5",
  } as const;
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">
      <path d={paths[kind]} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  magnetic = false,
  event,
  external,
  download,
  icon = "arrow",
  ariaLabel,
}: ButtonProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.6 });

  // Plain <a> for other origins, mail/tel, and static files (e.g. /resume.pdf):
  // Next's <Link> would try to prefetch a file as a route and 404.
  const isFile = /^\/[^#?]*\.[a-z0-9]{2,5}([?#]|$)/i.test(href);
  const isExternal = external ?? (Boolean(download) || isFile || /^(https?:|mailto:|tel:)/.test(href));
  const classes = cn(
    "group relative inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full font-mono [--pill-icon:14px] uppercase tracking-[0.08em] transition-colors duration-300",
    VARIANTS[variant],
    variant !== "quiet" && SIZES[size],
    variant !== "quiet" && icon !== "none" && "pill-icon-end",
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      <Icon kind={icon} />
    </>
  );

  const onClick = () => {
    if (event) track(event, { href });
  };

  const link = isExternal ? (
    <a
      href={href}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
      download={download || undefined}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      data-cursor="hover"
    >
      {content}
    </a>
  ) : (
    <Link href={href} className={classes} onClick={onClick} aria-label={ariaLabel} data-cursor="hover">
      {content}
    </Link>
  );

  // The magnetic wrapper renders either way (reduced motion only switches the
  // pull off), so server and client HTML match on hydration.
  if (!magnetic) return link;

  return (
    <motion.span
      ref={ref}
      className="inline-flex"
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduceMotion || e.pointerType !== "mouse" || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - (rect.left + rect.width / 2)) * 0.3);
        y.set((e.clientY - (rect.top + rect.height / 2)) * 0.4);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {link}
    </motion.span>
  );
}
