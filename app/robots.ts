import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Unlaunched blog: keep crawlers out even if a URL leaks.
      disallow: SITE_CONFIG.features.blog ? [] : ["/blog"],
    },
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
  };
}
