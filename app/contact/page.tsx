import type { Metadata } from "next";
import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/primitives/Reveal";
import { Button } from "@/components/primitives/Button";
import { ContactForm } from "@/components/contact/ContactForm";
import { ENGAGEMENTS } from "@/data/about";
import { SITE_CONFIG, SOCIAL_LINKS, bookingHref } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Arqum Usmani about a remote senior/lead product design role, a contract, or a design + build project.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <section className="pb-24 pt-32 md:pb-36 md:pt-44">
      <Container>
        <Reveal inView={false}>
          <p className="mb-6 font-mono text-mono-label uppercase text-ash">Contact</p>
          <h1 className="max-w-[14ch] font-display text-display-xl text-ink">
            Tell me what you&rsquo;re <span className="text-signal">building.</span>
          </h1>
          <p className="mt-6 max-w-[52ch] text-body-l text-graphite">
            A short brief is plenty. I reply within two business days. In a hurry? Book a call instead.
          </p>
          <div className="mt-8">
            <Button href={bookingHref()} event="cta_book_call" icon="arrow-up-right">
              Book a 20-min call
            </Button>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-16 md:mt-24 md:grid-cols-12 md:gap-10">
          <div className="space-y-10 md:col-span-5">
            <Reveal inView={false}>
              <p className="mb-6 font-mono text-mono-label uppercase text-ash">Ways to work together</p>
              <ul className="space-y-6">
                {ENGAGEMENTS.map((item) => (
                  <li key={item.id} className="border-l-[1.5px] border-mist pl-5">
                    <p className="font-display text-body-l font-medium text-ink">{item.title}</p>
                    <p className="mt-1 max-w-[44ch] text-body-s text-graphite">{item.body}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal index={1} className="border-t-[1.5px] border-mist pt-10">
              <p className="mb-4 font-mono text-mono-label uppercase text-ash">Direct</p>
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-body-l text-ink underline decoration-mist underline-offset-4 transition-colors hover:decoration-signal">
                {SITE_CONFIG.email}
              </a>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {SOCIAL_LINKS.map((link) => (
                  <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="font-mono text-mono-label uppercase text-graphite transition-colors hover:text-ink">
                    {link.label}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <Reveal index={2} className="card-hairline p-6 md:p-10">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
