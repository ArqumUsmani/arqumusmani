import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/primitives/Container";
import { DraftBanner } from "@/components/blog/DraftBanner";
import { blogVisible, getAllPosts } from "@/lib/content/blog";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on product design, UX engineering and building software people like using.",
  robots: SITE_CONFIG.features.blog ? undefined : { index: false, follow: false },
};

export default async function BlogIndex() {
  if (!blogVisible()) notFound();
  const posts = await getAllPosts();

  return (
    <section className="pb-24 pt-32 md:pb-36 md:pt-44">
      <Container>
        {!SITE_CONFIG.features.blog && <DraftBanner />}
        <p className="mb-6 font-mono text-mono-label uppercase text-ash">Writing</p>
        <h1 className="max-w-[16ch] font-display text-display-xl text-ink">
          Notes from the <span className="text-signal">work.</span>
        </h1>
        <p className="mt-8 max-w-[52ch] text-body-l text-graphite">
          Short write-ups on product design, UX engineering, and what I learn shipping real products. Also shared on LinkedIn and Instagram.
        </p>

        <ul className="mt-16 border-t-[1.5px] border-mist md:mt-24">
          {posts.length === 0 && <li className="py-10 text-body text-ash">No posts yet.</li>}
          {posts.map(({ frontmatter: post }) => (
            <li key={post.slug} className="border-b-[1.5px] border-mist">
              <Link href={`/blog/${post.slug}`} className="group grid gap-2 py-8 md:grid-cols-12 md:items-baseline md:gap-6">
                <p className="font-mono text-mono-label uppercase text-ash md:col-span-2">{post.date}</p>
                <div className="md:col-span-8">
                  <h2 className="font-display text-display-m text-ink transition-colors group-hover:text-signal">{post.title}</h2>
                  <p className="mt-2 text-body-s text-graphite">{post.excerpt}</p>
                </div>
                <p className="font-mono text-mono-label uppercase text-ash md:col-span-2 md:text-right">{post.published ? post.tags.join(" · ") : "Draft"}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
