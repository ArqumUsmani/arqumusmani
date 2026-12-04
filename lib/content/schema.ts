import { z } from "zod";

export const DOMAINS = ["Healthcare", "Industrial & IoT", "Enterprise", "AI & SaaS", "Consumer & Web"] as const;
export type Domain = (typeof DOMAINS)[number];

export const outcomeSchema = z.object({
  value: z.string(),
  label: z.string(),
});

/**
 * Flagship case studies (content/work/*.mdx). Most of this work is under
 * NDA: `nda: true` renders the confidentiality notice and swaps the
 * "view live" CTA for "walkthrough on a call".
 */
export const workFrontmatterSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  /** One-line card title, e.g. "Fuel-station automation". */
  short: z.string().min(1),
  thesis: z.string().min(1),
  client: z.string().min(1),
  /** Employer / engagement the work was done through. */
  via: z.string().min(1),
  nda: z.boolean(),
  role: z.string().min(1),
  team: z.string().optional(),
  timeline: z.string().min(1),
  platform: z.string().min(1),
  domain: z.enum(DOMAINS),
  year: z.number().int(),
  stack: z.array(z.string()).default([]),
  cover: z.string().min(1),
  /** What the cover shows, for screen readers. Required: covers carry meaning. */
  coverAlt: z.string().min(1),
  gallery: z.array(z.string()).default([]),
  /** Confirmed, quantified outcomes only. Empty is fine. */
  outcomes: z.array(outcomeSchema).default([]),
  /** Qualitative outcomes — what changed, stated plainly. */
  impact: z.array(z.string()).min(1),
  liveUrl: z.string().url().optional(),
  featured: z.boolean(),
  order: z.number().int(),
});

export type WorkFrontmatter = z.infer<typeof workFrontmatterSchema>;

export const noteFrontmatterSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  excerpt: z.string().min(1),
  date: z.string().min(1),
  tags: z.array(z.string()).default([]),
  published: z.boolean(),
});

export type NoteFrontmatter = z.infer<typeof noteFrontmatterSchema>;
