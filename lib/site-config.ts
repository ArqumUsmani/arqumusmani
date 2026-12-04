import { PROFESSIONAL_START_YEAR } from "@/data/career";

/**
 * Single source of truth for site identity — name, contact, socials, and the
 * base URL. Nothing else in the codebase should hardcode any of this.
 */
export const EXPERIENCE_YEARS = new Date().getFullYear() - PROFESSIONAL_START_YEAR;

export const SITE_CONFIG = {
  name: "Arqum Usmani",
  role: "Product Designer & UI Engineer",
  title: "Arqum Usmani — Senior Product Designer & UI Engineer",
  description: `Senior Product Designer and UI Engineer. ${EXPERIENCE_YEARS}+ years designing and shipping enterprise, healthcare and industrial software — from Figma to production front-end. Open to remote senior and lead roles.`,
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.arqumusmani.com",
  email: "arqamusmani@gmail.com",
  whatsapp: "+923332204980",
  locale: "en_US",
  /**
   * Booking link for the primary CTA (Cal.com / Calendly). Empty string =
   * not set yet: every "Book a call" button falls back to a pre-filled
   * email instead, so nothing ever renders as a dead link.
   */
  calUrl: process.env.NEXT_PUBLIC_CAL_URL || "",
  resume: "/resume.pdf",
  // Empty string = not shown (filtered out wherever socials render).
  social: {
    linkedin: "https://www.linkedin.com/in/arqumusmani/",
    behance: "https://www.behance.net/arqumusmani",
    dribbble: "https://dribbble.com/arqumusmani",
    instagram: "https://www.instagram.com/arqum.usmani/",
    github: "https://github.com/ArqumUsmani",
  },
  /**
   * "Recent projects" reads this account's public repos (lib/github.ts). A
   * repo shows up once it has a Website set in its About panel, or the
   * `portfolio` topic; the `portfolio-hide` topic keeps one off the site.
   */
  github: {
    user: "ArqumUsmani",
    siteRepo: "arqumusmani",
    showTopic: "portfolio",
    hideTopic: "portfolio-hide",
  },
  availability: "Open to remote Senior / Lead roles with US teams",
  features: {
    /** Blog is built but not public. Flip to true to launch it. */
    blog: false,
  },
} as const;

/** Where "Book a call" buttons point: the booking page, or a pre-filled email. */
export function bookingHref(): string {
  if (SITE_CONFIG.calUrl) return SITE_CONFIG.calUrl;
  const subject = encodeURIComponent("Intro call — let's talk");
  return `mailto:${SITE_CONFIG.email}?subject=${subject}`;
}

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: SITE_CONFIG.social.linkedin },
  { label: "Behance", href: SITE_CONFIG.social.behance },
  { label: "Dribbble", href: SITE_CONFIG.social.dribbble },
  { label: "Instagram", href: SITE_CONFIG.social.instagram },
  { label: "GitHub", href: SITE_CONFIG.social.github },
].filter((link) => link.href);
