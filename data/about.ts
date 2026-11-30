/**
 * Everything on the home page that isn't career history or project data:
 * capabilities, process, recognition, interests and engagement models.
 */

export const CAPABILITIES = [
  {
    id: "design",
    title: "Product design",
    lead: "From fuzzy requirement to a flow people don't have to think about.",
    items: ["User flows & information architecture", "Interaction & UI design", "Design systems", "Prototyping in Figma", "Requirements → design with BA & Ops"],
  },
  {
    id: "build",
    title: "Front-end engineering",
    lead: "I build what I design, so the details don't get lost in handoff.",
    items: ["React · Next.js · TypeScript", "Angular · Angular Material", "Tailwind CSS · HTML · CSS", "Motion & interaction", "Pairing with dev teams through delivery"],
  },
  {
    id: "domain",
    title: "Hard domains",
    lead: "Regulated, industrial and enterprise software, where getting it wrong costs real money.",
    items: ["Healthcare: FHIR, HL7, encrypted patient data", "IoT: RFID, fuel probes, PTS, kiosks", "Enterprise: HCM, payroll, ERP", "AI products for everyday users"],
  },
] as const;

export const PROCESS = [
  { step: "01", title: "Understand", body: "Talk to the people doing the work. Map the real task, not the requested screen." },
  { step: "02", title: "Simplify", body: "Cut steps, clicks and decisions until only the essential ones are left." },
  { step: "03", title: "Design", body: "High-fidelity flows and systems in Figma, built to be developed, not just presented." },
  { step: "04", title: "Ship", body: "Build it or pair with the team building it, until what's live matches what was designed." },
] as const;

export const TOOLS = [
  "Figma",
  "React",
  "Next.js",
  "Angular",
  "TypeScript",
  "Tailwind",
  "Framer",
  "Webflow",
  "GitHub",
  "Claude Code",
  "ChatGPT",
] as const;

export const RECOGNITION = [
  {
    id: "eotm",
    kicker: "June 2022",
    title: "Employee of the Month",
    body: "UI department, Stella Technology.",
  },
  {
    id: "maxfoster",
    kicker: "Certificate",
    title: "Business Communication Learning Journey",
    body: "MaxFoster Global, completed through Stella Technology.",
  },
  {
    id: "wit",
    kicker: "Campaign",
    title: "Women in Tech",
    body: "Shot and edited the campaign video with Stella's media team.",
  },
] as const;

/**
 * "Beyond the screen". Each tile shows a 3D object, then flips to a photo.
 * Drop photos at public/interests/<id>.jpg (4:5, ~1200px tall) and set
 * `photo` below — until then the back of the card shows a styled caption.
 */
export const INTERESTS = [
  {
    id: "gaming",
    title: "Gamer",
    line: "Games taught me more about feedback loops and onboarding than most UX books.",
    photo: "" as string,
    model: "controller",
  },
  {
    id: "cats",
    title: "Cat person",
    line: "Professional cat-lover. Unpaid UX researcher on how to ignore a perfectly good bed.",
    photo: "" as string,
    model: "cat",
  },
  {
    id: "motorbikes",
    title: "Rider",
    line: "Motorbike enthusiast. Two wheels, open roads, zero notifications.",
    photo: "" as string,
    model: "helmet",
  },
  {
    id: "travel",
    title: "Traveller",
    line: "New places and new problems. Travel is the reason I'm going fully remote.",
    photo: "" as string,
    model: "globe",
  },
] as const;

export type InterestModel = (typeof INTERESTS)[number]["model"];

export const ENGAGEMENTS = [
  {
    id: "fulltime",
    title: "Remote, full-time",
    tag: "Primary",
    body: "Senior or Lead Product Designer on a product team, paid in USD, with a path toward product or project leadership.",
    points: ["Own a product area end to end", "Design + front-end in one hire", "Comfortable across US / EU overlap"],
  },
  {
    id: "contract",
    title: "Contract & fractional",
    tag: "Selective",
    body: "A design lead for a defined stretch: a redesign, a new module, or getting a design system into shape.",
    points: ["Fixed scope or monthly retainer", "Works directly with founders & PMs", "Handoff-ready files, every time"],
  },
  {
    id: "freelance",
    title: "Design + build projects",
    tag: "Limited",
    body: "Websites and product UI designed and built in-house, for founders who want it done properly the first time.",
    points: ["Next.js / React builds", "Motion & interaction included", "A small number of projects at a time"],
  },
] as const;
