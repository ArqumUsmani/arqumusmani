import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { getAllWork } from "@/lib/content/work";

// The blog is deliberately absent until SITE_CONFIG.features.blog is true.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const work = await getAllWork();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_CONFIG.url, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_CONFIG.url}/work`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_CONFIG.url}/contact`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_CONFIG.url}/privacy`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const workRoutes: MetadataRoute.Sitemap = work.map((entry) => ({
    url: `${SITE_CONFIG.url}/work/${entry.frontmatter.slug}`,
    changeFrequency: "yearly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...workRoutes];
}
