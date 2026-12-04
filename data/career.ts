/**
 * Single source of truth for employment history. The home page Journey
 * timeline, the glance-strip stats and SITE_CONFIG's "N+ years" copy all
 * derive from this list, so none of them can drift out of sync.
 *
 * Content still to confirm with Arqum is tracked in CONTENT-TODO.md at the
 * repo root (internship roles/dates in particular) — not as visible
 * placeholder copy here.
 */

export type YearMonth = { year: number; month?: number };

export type CareerEntry = {
  id: string;
  org: string;
  role: string;
  /** null = dates not confirmed yet; the timeline shows `periodLabel` instead. */
  start: YearMonth | null;
  end: YearMonth | "Present" | null;
  /** Used when start/end are null. */
  periodLabel?: string;
  /**
   * "main" entries sit on the timeline spine. "parallel" entries ran
   * alongside a main role and render as a branch off the spine.
   */
  track: "main" | "parallel";
  kind: "full-time" | "part-time" | "internship" | "freelance";
  /** Short story-beat headline for the timeline, e.g. "Going deep on healthcare". */
  chapter: string;
  summary: string;
  clients?: string[];
  products?: string[];
  highlights: string[];
  /** Flagship case studies (content/work/<slug>.mdx) from this role. */
  caseStudies?: string[];
  /** Counts toward the "N+ years" figure. Defaults to true. */
  countsTowardExperience?: boolean;
};

export const CAREER: CareerEntry[] = [
  {
    id: "internships",
    chapter: "Learning the craft",
    org: "Jetnetix · Edge On Solutions",
    role: "Design & development intern",
    start: null,
    end: null,
    periodLabel: "Early career",
    track: "main",
    kind: "internship",
    summary: "Where it started: two internships learning how real product teams design, build and ship.",
    highlights: ["First production work across design and front-end"],
    countsTowardExperience: false,
  },
  {
    id: "ingenious",
    chapter: "Designing for the factory floor",
    org: "Ingenious Digital Systems",
    role: "UI/UX Designer & Front-end Developer",
    start: { year: 2019, month: 3 },
    end: { year: 2021, month: 12 },
    track: "main",
    kind: "full-time",
    summary:
      "Designed and built enterprise, IoT and automation software for some of Pakistan's largest energy, manufacturing and pharma companies.",
    clients: ["PSO", "CDC", "Engro Polymer", "Tapal", "Byco Petroleum", "Pfizer"],
    highlights: [
      "Byco: end-to-end fuel-station automation — PTS tank data, fuel-level probes, dispenser metering, one monitoring portal",
      "Engro Polymer: RFID vehicle in/out tracking that replaced manual paper logs",
      "CDC: a CNIC-scanning visitor kiosk that replaced the reception desk",
      "PSO & Pfizer: employee and inventory management systems",
      "Tapal: SMD display layouts for live vehicle departure information",
    ],
    caseStudies: ["byco-fuel-automation", "engro-rfid-fleet", "cdc-visitor-kiosk"],
  },
  {
    id: "stella",
    chapter: "Going deep on healthcare",
    org: "Stella Technology",
    role: "UI/UX Engineer",
    start: { year: 2022, month: 2 },
    end: { year: 2025, month: 9 },
    track: "main",
    kind: "full-time",
    summary:
      "Designed and built the interfaces for US healthcare products (EMR / PHR) where patient data is encrypted end to end and regulation is strict.",
    products: ["Health e Connections", "Sequent Web Admin", "Equinox PHR"],
    highlights: [
      "Designed the full interface for Health e Connections and Sequent Web Admin",
      "Worked with FHIR, HL7 and encrypted patient data under US healthcare regulation",
      "Built the production UI in Angular + Angular Material and unblocked other developers",
      "Employee of the Month, June 2022 — UI department",
      "Shot and edited the company's Women in Tech campaign with the media team",
      "Certified: Business Communication Learning Journey, MaxFoster Global",
    ],
    caseStudies: ["stella-health-platform"],
  },
  {
    id: "cloudfruit",
    chapter: "Zero to one, as the only designer",
    org: "CloudFruit",
    role: "Product Designer (part-time) — sole designer",
    start: { year: 2024, month: 7 },
    end: { year: 2025, month: 7 },
    track: "parallel",
    kind: "part-time",
    summary:
      "Alongside Stella: the only designer on Hiiboo, an AI assistant for first-time AI users — web app and mobile app, from a blank canvas.",
    products: ["Hiiboo", "OneXerp", "CloudBloom"],
    highlights: [
      "Designed Hiiboo's web and mobile apps from scratch",
      "Revamped the OneXerp ERP portal end to end",
      "Designed the CloudBloom website",
    ],
    caseStudies: ["hiiboo"],
  },
  {
    id: "oak-street",
    chapter: "Making payroll feel simple",
    org: "Oak Street Technologies",
    role: "Product Designer — Enwage",
    start: { year: 2025, month: 10 },
    end: "Present",
    track: "main",
    kind: "full-time",
    summary:
      "Own the product design of Enwage, a cloud HCM & payroll platform: new features, simpler flows, fewer clicks.",
    products: ["Enwage"],
    highlights: [
      "Redesigned user flows to cut clicks and manual effort across the product",
      "Turn BA and Ops requirements into shippable designs",
      "Hand off to and pair with the front-end team through development",
      "Design backup across the wider design & development department",
    ],
    caseStudies: ["enwage-hcm"],
  },
  {
    id: "freelance",
    chapter: "Always building something on the side",
    org: "Independent",
    role: "Side projects: product design & build",
    start: { year: 2019 },
    end: "Present",
    track: "parallel",
    kind: "freelance",
    summary: "Side projects alongside my full-time roles: brand sites, storefronts and product UI for founders and small teams, designed and built.",
    products: ["Techventics", "The Laundry & Co", "Wafiq Superstores"],
    highlights: ["Design + build, end to end", "Recent: Techventics, The Laundry & Co, Wafiq Superstores"],
    countsTowardExperience: false,
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatYearMonth(value: YearMonth): string {
  return value.month ? `${MONTHS[value.month - 1]} ${value.year}` : String(value.year);
}

export function formatCareerPeriod(entry: CareerEntry): string {
  if (!entry.start) return entry.periodLabel ?? "";
  const end = entry.end === "Present" ? "Present" : entry.end ? formatYearMonth(entry.end) : "";
  return `${formatYearMonth(entry.start)} — ${end}`;
}

const dated = CAREER.filter((entry) => entry.start !== null);

/** First year of professional (non-internship, non-freelance) work. */
export const PROFESSIONAL_START_YEAR = Math.min(
  ...dated.filter((entry) => entry.countsTowardExperience !== false).map((entry) => entry.start!.year),
);

/** Companies worked with, as an employee or contractor (excludes freelance & internships). */
export const COMPANIES_COUNT = CAREER.filter(
  (entry) => entry.kind === "full-time" || entry.kind === "part-time",
).length;

/** The role currently held — for the hero / nav. */
export const CURRENT_ROLE = CAREER.find((entry) => entry.end === "Present" && entry.kind === "full-time");
