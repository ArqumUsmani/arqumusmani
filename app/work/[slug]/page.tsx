import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/primitives/Reveal";
import { Button } from "@/components/primitives/Button";
import { MetaBar } from "@/components/work/MetaBar";
import { ConfidentialNotice } from "@/components/work/ConfidentialNotice";
import { ReadingProgress } from "@/components/work/ReadingProgress";
import { ChainedNav } from "@/components/work/ChainedNav";
import { getAllWork, getWorkBySlug, getAdjacentWork } from "@/lib/content/work";
import { JsonLd } from "@/components/JsonLd";
import { creativeWorkJsonLd } from "@/lib/json-ld";
import { bookingHref } from "@/lib/site-config";

export async function generateStaticParams() {
  const work = await getAllWork();
  return work.map((entry) => ({ slug: entry.frontmatter.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getWorkBySlug(slug);
  if (!entry) return {};

  const { frontmatter } = entry;
  return {
    title: frontmatter.title,
    description: frontmatter.thesis,
    alternates: {
      canonical: `/work/${frontmatter.slug}`,
    },
    openGraph: {
      title: frontmatter.title,
      description: frontmatter.thesis,
      type: "article",
    },
  };
}

export default async function WorkCaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = await getWorkBySlug(slug);
  if (!entry) notFound();

  const { frontmatter: fm, content } = entry;
  const next = await getAdjacentWork(slug);

  return (
    <>
      <JsonLd data={creativeWorkJsonLd(fm)} />
      <ReadingProgress />

      <section className="pt-32 md:pt-44">
        <Container>
          <Reveal inView={false}>
            <p className="mb-6 flex flex-wrap items-center gap-3 font-mono text-mono-label uppercase text-ash">
              <span className="text-signal">{fm.domain}</span>
              <span className="h-[1.5px] w-6 bg-mist" aria-hidden="true" />
              {fm.client}
              {fm.nda && <span className="pill-6 pill-border inline-flex items-center border-mist text-[10px]">NDA</span>}
            </p>
          </Reveal>
          {/* Not wrapped in Reveal: it's the LCP element on a direct visit. */}
          <h1 className="max-w-[22ch] font-display text-display-l text-ink">{fm.title}</h1>
          <Reveal inView={false} index={1}>
            <p className="mt-6 max-w-[60ch] text-body-l text-graphite">{fm.thesis}</p>
          </Reveal>
          <Reveal inView={false} index={2} className="mt-8 flex flex-wrap items-center gap-3">
            {fm.liveUrl ? (
              <Button href={fm.liveUrl} event="case_live_link" icon="arrow-up-right">
                See it live
              </Button>
            ) : (
              <Button href={bookingHref()} event="cta_walkthrough" icon="arrow-up-right">
                Walkthrough on a call
              </Button>
            )}
            {fm.nda && <ConfidentialNotice />}
          </Reveal>
        </Container>

        <Container className="mt-12 md:mt-16">
          <div className="overflow-hidden rounded-[var(--radius-2xl)] border-[1.5px] border-mist bg-fog">
            <Image src={fm.cover} alt={`Illustration for ${fm.title}`} width={1600} height={1000} priority unoptimized className="h-auto w-full" />
          </div>
        </Container>
      </section>

      <MetaBar role={fm.role} timeline={fm.timeline} platform={fm.platform} domain={fm.domain} via={fm.via} team={fm.team} />

      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-10 md:grid-cols-12">
            <Reveal className="md:col-span-4">
              <p className="font-mono text-mono-label uppercase text-ash">Impact</p>
            </Reveal>
            <ul className="md:col-span-8">
              {fm.impact.map((item, i) => (
                <li key={item} className="border-b-[1.5px] border-mist first:border-t-[1.5px]">
                  <Reveal index={i} className="flex gap-5 py-5">
                    <span className="font-mono text-mono-label text-signal">0{i + 1}</span>
                    <span className="text-body-l text-ink">{item}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          {fm.stack.length > 0 && (
            <div className="mt-12 grid gap-10 md:grid-cols-12">
              <p className="font-mono text-mono-label uppercase text-ash md:col-span-4">Scope & stack</p>
              <ul className="flex flex-wrap gap-2 md:col-span-8">
                {fm.stack.map((item) => (
                  <li key={item} className="pill-8 pill-border inline-flex items-center border-mist bg-fog font-mono text-[11px] uppercase tracking-[0.08em] text-graphite">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>

      {fm.gallery.length > 0 && (
        <section className="pb-20">
          <Container>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8">
              {fm.gallery.map((src, i) => (
                <div key={src} className="overflow-hidden rounded-[var(--radius-xl)] border-[1.5px] border-mist bg-fog">
                  <Image src={src} alt={`${fm.title}: image ${i + 1}`} width={1600} height={1000} sizes="(max-width: 768px) 100vw, 50vw" className="h-auto w-full" />
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="border-t-[1.5px] border-mist py-20 md:py-28">
        <Container>
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-8 md:col-start-5">
              <article>{content}</article>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-20 md:pb-28">
        <Container>
          <div className="card-hairline flex flex-col items-start justify-between gap-8 p-8 md:flex-row md:items-center md:p-12">
            <div>
              <p className="font-mono text-mono-label uppercase text-ash">{fm.nda ? "Want the full story?" : "Like what you see?"}</p>
              <p className="mt-3 max-w-[30ch] font-display text-display-m text-ink">
                {fm.nda ? "I'll walk you through the real screens on a call." : "Let's talk about what you're building."}
              </p>
            </div>
            <Button href={bookingHref()} size="lg" magnetic event="cta_book_call" icon="arrow-up-right">
              Book a 20-min call
            </Button>
          </div>
        </Container>
      </section>

      {next && <ChainedNav slug={next.frontmatter.slug} title={next.frontmatter.title} domain={next.frontmatter.domain} />}
    </>
  );
}
