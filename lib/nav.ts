/** Home-page sections, in scroll order. Drives the nav, section rail and ⌘K menu. */
export const SECTIONS = [
  { id: "top", label: "Intro" },
  { id: "capabilities", label: "What I bring" },
  { id: "journey", label: "Journey" },
  { id: "work", label: "Work" },
  { id: "beyond", label: "Beyond" },
  { id: "hire", label: "Work with me" },
  { id: "contact", label: "Contact" },
] as const;

export const NAV_ITEMS = [
  { label: "Journey", href: "/#journey" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#beyond" },
  { label: "Contact", href: "/#contact" },
] as const;
