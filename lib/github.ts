import { SITE_CONFIG } from "@/lib/site-config";

/**
 * "Recent projects": websites published from Arqum's GitHub, read live from
 * the public API so a new one appears without touching this codebase.
 *
 * A repo is shown when it is public, not a fork, not archived, not this site,
 * and has a Website set in its About panel (or the `portfolio` topic). The
 * `portfolio-hide` topic keeps one off. Its card reads:
 *   title        the repo description's text before " — " or " | ", if
 *                there is one; otherwise the repo name, tidied
 *                ("Waffiq-Superstores" → "Waffiq Superstores")
 *   description  the rest of the description
 *   links        the Website, and the code on GitHub
 *
 * A project already written up in data/projects.ts can name its repo
 * (`github`); its client name, summary and live URL then replace the repo's,
 * so the two never disagree.
 *
 * The data is cached for 15 minutes (ISR). If GitHub fails or rate-limits a
 * refresh, the error is thrown so Next keeps serving the last good page
 * rather than an empty section. Set GITHUB_TOKEN (a fine-grained token with
 * no permissions, i.e. public read) to raise the rate limit from 60 to 5,000
 * requests an hour; it is optional.
 */

export const GITHUB_PROJECTS_TAG = "github-projects";
const REVALIDATE_SECONDS = 900;
const LIMIT = 6;

/** A hand-written project that names its repo: its wording wins on the card. */
export type CuratedRepo = { repo: string; title: string; summary: string; liveUrl?: string };

export type GithubProject = {
  id: number;
  title: string;
  description: string | null;
  siteUrl: string | null;
  repoUrl: string;
  language: string | null;
  createdAt: string;
};

type Repo = {
  id: number;
  name: string;
  description: string | null;
  homepage: string | null;
  html_url: string;
  language: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  private: boolean;
  created_at: string;
};

/** "https://www.Example.com/" → "example.com", for comparing sites. */
export function siteKey(url: string): string {
  return url.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/+$/, "");
}

function absoluteUrl(homepage: string | null): string | null {
  const url = homepage?.trim();
  if (!url) return null;
  const withScheme = /^https?:\/\//i.test(url) ? url : `https://${url}`;
  try {
    return new URL(withScheme).toString();
  } catch {
    return null;
  }
}

/** "Waffiq-Superstores" → "Waffiq Superstores"; "laundry_co" → "Laundry Co". */
function tidyName(name: string): string {
  return name
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}

/** "Laundry & Co — booking site for a laundromat" → title + description. */
function splitDescription(description: string | null): { title: string | null; text: string | null } {
  const text = description?.trim() || null;
  if (!text) return { title: null, text: null };
  const m = /^(.{1,60}?)\s+[—–|]\s+(.+)$/.exec(text);
  return m ? { title: m[1].trim(), text: m[2].trim() } : { title: null, text };
}

/**
 * The newest published projects, newest first. `alreadyShown` lists live URLs
 * the site already features (hand-written project cards), which are skipped.
 */
export async function getGithubProjects(alreadyShown: string[] = [], curated: CuratedRepo[] = []): Promise<GithubProject[]> {
  const { user, siteRepo, showTopic, hideTopic } = SITE_CONFIG.github;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "portfolio-site",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  let repos: Repo[];
  try {
    const res = await fetch(`https://api.github.com/users/${user}/repos?type=owner&sort=created&per_page=100`, {
      headers,
      next: { revalidate: REVALIDATE_SECONDS, tags: [GITHUB_PROJECTS_TAG] },
    });
    if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
    repos = (await res.json()) as Repo[];
  } catch (error) {
    // At build time and in dev, an unreachable GitHub just hides the cards.
    // At runtime, throwing keeps the last successfully generated page.
    const building = process.env.NEXT_PHASE === "phase-production-build";
    if (process.env.NODE_ENV !== "production" || building) {
      console.warn(`[github] recent projects unavailable: ${(error as Error).message}`);
      return [];
    }
    throw error;
  }

  const shown = new Set(alreadyShown.map(siteKey));
  const byRepo = new Map(curated.map((c) => [c.repo.toLowerCase(), c]));
  return repos
    .filter((r) => !r.fork && !r.archived && !r.private && r.name.toLowerCase() !== siteRepo.toLowerCase())
    .filter((r) => !r.topics?.includes(hideTopic))
    .map((r) => ({ repo: r, siteUrl: absoluteUrl(r.homepage) }))
    .filter(({ repo, siteUrl }) => siteUrl || repo.topics?.includes(showTopic))
    .filter(({ siteUrl }) => !siteUrl || !shown.has(siteKey(siteUrl)))
    .sort((a, b) => b.repo.created_at.localeCompare(a.repo.created_at))
    .slice(0, LIMIT)
    .map(({ repo, siteUrl }) => {
      const own = byRepo.get(repo.name.toLowerCase());
      const { title, text } = splitDescription(repo.description);
      return {
        id: repo.id,
        title: own?.title ?? title ?? tidyName(repo.name),
        description: own?.summary ?? text,
        siteUrl: own?.liveUrl ?? siteUrl,
        repoUrl: repo.html_url,
        language: repo.language,
        createdAt: repo.created_at,
      };
    });
}
