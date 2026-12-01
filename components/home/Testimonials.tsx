import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { TestimonialCard } from "@/components/home/TestimonialCard";
import { TESTIMONIALS } from "@/lib/testimonials";
import { SITE_CONFIG } from "@/lib/site-config";

/**
 * LinkedIn recommendations, word for word (data/testimonials.json, filled by
 * scripts/import-linkedin-recommendations.mjs). Renders nothing until there's
 * at least one.
 */
export function Testimonials({ index }: { index: string }) {
  if (TESTIMONIALS.length === 0) return null;
  const recommendationsUrl = `${SITE_CONFIG.social.linkedin.replace(/\/$/, "")}/details/recommendations/`;

  return (
    <section id="testimonials" className="relative border-t-[1px] border-mist py-24 md:py-32">
      <Container>
        <SectionHeading
          index={index}
          eyebrow="Kind words"
          title={
            <>
              From the people <span className="text-signal">I&rsquo;ve shipped with.</span>
            </>
          }
          lead="Recommendations from LinkedIn, unedited."
        />
        {/* Masonry: recommendations vary a lot in length. */}
        <ul className="mt-14 columns-1 gap-4 md:mt-16 md:columns-2 lg:columns-3">
          {TESTIMONIALS.map((t, i) => (
            <li key={t.id} className="mb-4 break-inside-avoid">
              <Reveal index={i % 3}>
                <TestimonialCard testimonial={t} />
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-8 flex justify-center">
          <a
            href={recommendationsUrl}
            target="_blank"
            rel="noreferrer"
            className="pill-10 pill-border pill-icon-end [--pill-icon:0.6em] inline-flex items-center gap-2 border-mist font-mono text-mono-label uppercase text-graphite transition-colors duration-300 hover:border-ink hover:text-ink"
          >
            All recommendations on LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
