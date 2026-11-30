import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import { compileMDX } from "next-mdx-remote/rsc";
import { proseComponents } from "@/components/mdx";
import { noteFrontmatterSchema, type NoteFrontmatter } from "@/lib/content/schema";
import { SITE_CONFIG } from "@/lib/site-config";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

export type BlogPost = { frontmatter: NoteFrontmatter; content: React.ReactElement };

/**
 * The blog is built but not launched. In production every blog route 404s
 * until SITE_CONFIG.features.blog is true; in `next dev` it renders (with a
 * draft banner) so posts can be written and previewed.
 */
export function blogVisible(): boolean {
  return SITE_CONFIG.features.blog || process.env.NODE_ENV !== "production";
}

export const getAllPosts = cache(async (): Promise<BlogPost[]> => {
  const files = (await readdir(BLOG_DIR).catch(() => [] as string[])).filter((f) => f.endsWith(".mdx"));
  const posts = await Promise.all(
    files.map(async (file) => {
      const raw = await readFile(path.join(BLOG_DIR, file), "utf8");
      const { content, frontmatter } = await compileMDX<Record<string, unknown>>({
        source: raw,
        options: { parseFrontmatter: true, blockJS: false },
        components: proseComponents,
      });
      const result = noteFrontmatterSchema.safeParse(frontmatter);
      if (!result.success) {
        throw new Error(`Invalid frontmatter in content/blog/${file}: ${result.error.message}`);
      }
      return { frontmatter: result.data, content };
    }),
  );
  // Unpublished drafts are only listed in dev.
  const visible = process.env.NODE_ENV === "production" ? posts.filter((p) => p.frontmatter.published) : posts;
  return visible.sort((a, b) => b.frontmatter.date.localeCompare(a.frontmatter.date));
});

export async function getPost(slug: string): Promise<BlogPost | undefined> {
  return (await getAllPosts()).find((p) => p.frontmatter.slug === slug);
}
