import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/primitives/Container";
import { ArrowLink } from "@/components/primitives/ArrowLink";
import { DraftBanner } from "@/components/blog/DraftBanner";
import { blogVisible, getAllPosts, getPost } from "@/lib/content/blog";
import { SITE_CONFIG } from "@/lib/site-config";

export async function generateStaticParams() {
  if (!blogVisible()) return [];
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.frontmatter.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogVisible() ? await getPost(slug) : undefined;
  if (!post) return {};
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    robots: SITE_CONFIG.features.blog && post.frontmatter.published ? undefined : { index: false, follow: false },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  if (!blogVisible()) notFound();
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const { frontmatter: fm, content } = post;

  return (
    <section className="pb-24 pt-32 md:pb-36 md:pt-44">
      <Container>
        {(!SITE_CONFIG.features.blog || !fm.published) && <DraftBanner />}
        <div className="mx-auto max-w-[760px]">
          <p className="mb-6 font-mono text-mono-label uppercase text-ash">
            {fm.date} {fm.tags.length > 0 && `· ${fm.tags.join(" · ")}`}
          </p>
          <h1 className="font-display text-display-l text-ink">{fm.title}</h1>
          <p className="mt-6 text-body-l text-graphite">{fm.excerpt}</p>
          <article className="mt-16 border-t-[1.5px] border-mist pt-16">{content}</article>
          <div className="mt-20">
            <ArrowLink href="/blog">All writing</ArrowLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
