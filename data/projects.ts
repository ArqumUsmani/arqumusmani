import type { Domain } from "@/lib/content/schema";

/**
 * Shorter project entries that don't get a full case-study page — either
 * because the work is under NDA with little that can be said publicly, or
 * because it's a smaller engagement. Flagship case studies live in
 * content/work/*.mdx; lib/content/projects.ts merges both into one list.
 */
export type ProjectCard = {
  id: string;
  title: string;
  client: string;
  via: string;
  domain: Domain;
  year: string;
  summary: string;
  platform: string;
  liveUrl?: string;
  /** Its GitHub repo name, if it has one. Recent projects then uses this
   * entry's client name, summary and live URL instead of the repo's. */
  github?: string;
  nda: boolean;
};

export const PROJECT_CARDS: ProjectCard[] = [
  {
    id: "techventics",
    title: "Techventics — agency website",
    client: "Techventics",
    via: "Freelance",
    domain: "Consumer & Web",
    year: "Recent",
    summary: "Brand site for a multi-office digital agency and IT hardware reseller: services, work, process and contact, designed and built.",
    platform: "Web",
    liveUrl: "https://techventics.com",
    github: "techventics",
    nda: false,
  },
  {
    id: "laundry-co",
    title: "The Laundry & Co",
    client: "The Laundry & Co",
    via: "Freelance",
    domain: "Consumer & Web",
    year: "Recent",
    summary: "A motion-led website for a laundry service brand — wash, rinse, spin.",
    platform: "Web",
    liveUrl: "https://laundry-co-phi.vercel.app",
    github: "Laundry-Co",
    nda: false,
  },
  {
    id: "wafiq",
    title: "Wafiq Superstores",
    client: "Wafiq Superstores",
    via: "Freelance",
    domain: "Consumer & Web",
    year: "Recent",
    summary: "A bilingual English / Urdu grocery storefront with category browsing.",
    platform: "Web",
    liveUrl: "https://wafiq-sable.vercel.app",
    github: "Waffiq-Superstores",
    nda: false,
  },
  {
    id: "onexerp",
    title: "OneXerp — ERP portal revamp",
    client: "OneXerp",
    via: "CloudFruit",
    domain: "Enterprise",
    year: "2024–25",
    summary: "Revamped the entire ERP portal, including the order & logistics module and a new product landing page.",
    platform: "Web app",
    nda: true,
  },
  {
    id: "cloudbloom",
    title: "CloudBloom — website",
    client: "CloudBloom",
    via: "CloudFruit",
    domain: "AI & SaaS",
    year: "2024–25",
    summary: "Website design for CloudBloom, delivered as part of the CloudFruit engagement.",
    platform: "Web",
    nda: false,
  },
  {
    id: "pso",
    title: "PSO — employee & inventory management",
    client: "PSO",
    via: "Ingenious Digital Systems",
    domain: "Enterprise",
    year: "2019–21",
    summary: "Designed and developed an employee and inventory management system for one of the country's largest oil marketing companies.",
    platform: "Web app",
    nda: true,
  },
  {
    id: "pfizer",
    title: "Pfizer — employee management system",
    client: "Pfizer",
    via: "Ingenious Digital Systems",
    domain: "Enterprise",
    year: "2019–21",
    summary: "Designed and developed an internal employee management system.",
    platform: "Web app",
    nda: true,
  },
  {
    id: "tapal",
    title: "Tapal — live departure displays",
    client: "Tapal",
    via: "Ingenious Digital Systems",
    domain: "Industrial & IoT",
    year: "2019–21",
    summary: "Installed SMD screens and designed the display layouts for vehicle departure times and live operational information.",
    platform: "Large-format displays",
    nda: true,
  },
  {
    id: "trashmatic",
    title: "Trashmatic — Sindh Solid Waste Management",
    client: "SSWM",
    via: "Ingenious Digital Systems",
    domain: "Industrial & IoT",
    year: "2019–21",
    summary: "Web catalogue for Trashmatic, built for Sindh Solid Waste Management.",
    platform: "Web",
    liveUrl: "https://trashmatic.arcmines.com/",
    nda: false,
  },
  {
    id: "icovid",
    title: "I-Covid19 — tracking & helpline app",
    client: "Ingenious Digital Systems",
    via: "Ingenious Digital Systems",
    domain: "Healthcare",
    year: "2020",
    summary: "A COVID-19 tracking and helpline mobile app designed during the pandemic.",
    platform: "Mobile",
    nda: false,
  },
  {
    id: "hrm",
    title: "HRM web app & employee tracking app",
    client: "Ingenious Digital Systems",
    via: "Ingenious Digital Systems",
    domain: "Enterprise",
    year: "2019–21",
    summary: "A human-resource management web app and its companion employee-tracking mobile app.",
    platform: "Web + mobile",
    nda: true,
  },
  {
    id: "zapit",
    title: "Zapit — grocery app",
    client: "Zapit",
    via: "Ingenious Digital Systems",
    domain: "Consumer & Web",
    year: "2019–21",
    summary: "Mobile grocery shopping app, designed end to end.",
    platform: "Mobile",
    nda: false,
  },
];
