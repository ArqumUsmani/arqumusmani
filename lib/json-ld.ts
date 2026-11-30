import { SITE_CONFIG } from "@/lib/site-config";
import type { WorkFrontmatter } from "@/lib/content/schema";

export function personJsonLd() {
  const sameAs = Object.values(SITE_CONFIG.social).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    email: `mailto:${SITE_CONFIG.email}`,
    jobTitle: `Senior ${SITE_CONFIG.role}`,
    description: SITE_CONFIG.description,
    image: `${SITE_CONFIG.url}/about/portrait.webp`,
    knowsAbout: ["Product Design", "UX Design", "UI Engineering", "Design Systems", "Healthcare Software", "Industrial IoT", "Enterprise SaaS"],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function creativeWorkJsonLd(frontmatter: WorkFrontmatter) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: frontmatter.title,
    description: frontmatter.thesis,
    url: `${SITE_CONFIG.url}/work/${frontmatter.slug}`,
    image: `${SITE_CONFIG.url}${frontmatter.cover}`,
    datePublished: String(frontmatter.year),
    creator: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    keywords: [frontmatter.domain, ...frontmatter.stack].join(", "),
  };
}
