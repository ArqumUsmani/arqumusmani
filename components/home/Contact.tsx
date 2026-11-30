import Image from "next/image";
import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/primitives/Reveal";
import { Button } from "@/components/primitives/Button";
import { CopyEmail } from "@/components/home/CopyEmail";
import { RotatingBadge } from "@/components/home/RotatingBadge";
import { SITE_CONFIG, SOCIAL_LINKS, bookingHref } from "@/lib/site-config";

export function Contact() {
  return (
    <section id="contact" className="bg-grain relative overflow-hidden border-t-[1.5px] border-mist py-24 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute -right-[10vw] -top-[10vw] h-[50vw] w-[50vw] rounded-full bg-signal/10 blur-[140px]" />
      <Container className="relative z-10">
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-mono-label uppercase text-ash">
            <span className="text-signal">(07)</span>
            <span className="h-[1.5px] w-8 bg-mist" aria-hidden="true" />
            Contact
          </p>
        </Reveal>

        <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal index={1}>
            <h2 className="max-w-[14ch] font-display text-display-xl text-ink">
              Let&rsquo;s build something worth <span className="text-signal">shipping.</span>
            </h2>
          </Reveal>
          <Reveal index={2} className="relative hidden shrink-0 md:block">
            <div className="relative h-[clamp(260px,26vw,380px)] w-[clamp(200px,20vw,300px)] overflow-hidden rounded-[var(--radius-2xl)] border-[1.5px] border-mist bg-fog">
              <Image src="/about/portrait-side.webp" alt="" fill sizes="300px" className="object-cover object-top grayscale" />
            </div>
            <RotatingBadge id="contact" text="Available for work ✦ Say hello ✦ " center="↗" className="absolute -bottom-10 -left-12 h-32 w-32 rounded-full bg-paper" />
          </Reveal>
        </div>

        <Reveal index={3} className="mt-14 flex flex-wrap items-center gap-3">
          <Button href={bookingHref()} size="lg" magnetic event="cta_book_call" icon="arrow-up-right">
            Book a 20-min call
          </Button>
          <CopyEmail email={SITE_CONFIG.email} />
          <Button href={SITE_CONFIG.resume} variant="ghost" size="lg" icon="download" event="cta_resume" download>
            Résumé
          </Button>
        </Reveal>

        <div className="mt-20 grid gap-10 border-t-[1.5px] border-mist pt-10 md:grid-cols-3">
          <Reveal>
            <p className="font-mono text-mono-label uppercase text-ash">Response time</p>
            <p className="mt-3 text-body text-graphite">Usually within two business days.</p>
          </Reveal>
          <Reveal index={1}>
            <p className="font-mono text-mono-label uppercase text-ash">Prefer a form?</p>
            <a href="/contact" className="mt-3 inline-block text-body text-ink underline decoration-mist underline-offset-4 transition-colors hover:decoration-signal">
              Send a short brief →
            </a>
          </Reveal>
          <Reveal index={2}>
            <p className="font-mono text-mono-label uppercase text-ash">Elsewhere</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer" className="text-body text-ink underline decoration-mist underline-offset-4 transition-colors hover:decoration-signal">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
