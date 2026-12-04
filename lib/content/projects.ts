import { cache } from "react";
import { getAllWork } from "@/lib/content/work";
import { PROJECT_CARDS } from "@/data/projects";
import type { Domain } from "@/lib/content/schema";

/** One shape for every project, flagship case study or short card. */
export type ProjectSummary = {
  id: string;
  title: string;
  summary: string;
  client: string;
  via: string;
  domain: Domain;
  period: string;
  platform: string;
  nda: boolean;
  flagship: boolean;
  /** Internal case-study URL (flagships only). */
  href?: string;
  liveUrl?: string;
  cover?: string;
  coverAlt?: string;
};

export const getAllProjects = cache(async (): Promise<ProjectSummary[]> => {
  const work = await getAllWork();

  const flagships: ProjectSummary[] = work.map(({ frontmatter: fm }) => ({
    id: fm.slug,
    title: fm.short,
    summary: fm.thesis,
    client: fm.client,
    via: fm.via,
    domain: fm.domain,
    period: fm.timeline,
    platform: fm.platform,
    nda: fm.nda,
    flagship: true,
    href: `/work/${fm.slug}`,
    liveUrl: fm.liveUrl,
    cover: fm.cover,
    coverAlt: fm.coverAlt,
  }));

  const cards: ProjectSummary[] = PROJECT_CARDS.map((card) => ({
    id: card.id,
    title: card.title,
    summary: card.summary,
    client: card.client,
    via: card.via,
    domain: card.domain,
    period: card.year,
    platform: card.platform,
    nda: card.nda,
    flagship: false,
    liveUrl: card.liveUrl,
  }));

  return [...flagships, ...cards];
});
