import { TESTIMONIALS } from "@/lib/testimonials";

/** Home-page sections, in scroll order. Drives the nav, section rail and ⌘K menu. */
export const SECTIONS = [
  { id: "top", label: "Intro" },
  { id: "capabilities", label: "What I bring" },
  { id: "journey", label: "Journey" },
  { id: "work", label: "Work" },
  { id: "projects", label: "Recent projects" },
  { id: "beyond", label: "Beyond" },
  // Only once there are recommendations to show (see lib/testimonials.ts).
  ...(TESTIMONIALS.length ? [{ id: "testimonials", label: "Kind words" }] : []),
  { id: "contact", label: "Contact" },
];

export const NAV_ITEMS = [
  { label: "Journey", href: "/#journey" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#beyond" },
  { label: "Contact", href: "/#contact" },
] as const;
