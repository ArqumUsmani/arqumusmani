import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/primitives/Reveal";
import { Button } from "@/components/primitives/Button";
import { CopyEmail } from "@/components/home/CopyEmail";
import { PeacockEye } from "@/components/art/PeacockEye";
import { SITE_CONFIG, SOCIAL_LINKS, bookingHref } from "@/lib/site-config";

export function Contact({ index }: { index: string }) {
  return (
    <section id="contact" className="relative overflow-hidden border-t-[1px] border-mist py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[40vw] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/10 blur-[120px]" />
      <Container className="relative text-center">
        <Reveal>
          <p className="font-mono text-mono-label uppercase text-ash">
            <span className="text-signal">({index})</span> &nbsp;Contact
          </p>
        </Reveal>
        <Reveal index={1}>
          <h2 className="mx-auto mt-6 max-w-[16ch] font-display text-display-xl text-ink">
            Let&rsquo;s build something worth <PeacockEye className="mx-[0.02em] h-[0.95em] align-[-0.16em]" />{" "}
            <span className="text-signal">shipping.</span>
          </h2>
        </Reveal>
        <Reveal index={2}>
          <p className="mx-auto mt-6 max-w-[44ch] text-body text-graphite">Open to remote senior and lead roles, and a few freelance projects. I usually reply within two business days.</p>
        </Reveal>

        <Reveal index={3} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button href={bookingHref()} size="lg" magnetic event="cta_book_call" icon="arrow-up-right">
            Book a 20-min call
          </Button>
          <CopyEmail email={SITE_CONFIG.email} />
          <Button href={SITE_CONFIG.resume} variant="ghost" size="lg" icon="download" event="cta_resume" download>
            Résumé
          </Button>
        </Reveal>

        <Reveal index={4}>
          <ul className="mt-12 flex flex-wrap items-center justify-center gap-2">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-10 pill-border pill-icon-end [--pill-icon:0.6em] inline-flex items-center gap-2 border-mist bg-fog font-mono text-mono-label uppercase text-graphite transition-colors hover:border-signal hover:text-signal"
                >
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href="/contact"
                className="pill-10 pill-border pill-icon-end [--pill-icon:0.6em] inline-flex items-center gap-2 border-mist bg-fog font-mono text-mono-label uppercase text-graphite transition-colors hover:border-signal hover:text-signal"
              >
                Send a brief <span aria-hidden="true">→</span>
              </a>
            </li>
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
