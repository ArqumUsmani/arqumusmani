import Link from "next/link";
import { Container } from "@/components/primitives/Container";
import { Clock } from "@/components/layout/Clock";
import { NAV_ITEMS } from "@/lib/nav";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t-[1px] border-mist">
      <Container className="grid gap-10 py-14 md:grid-cols-12 md:py-16">
        <div className="md:col-span-5">
          <p className="font-display text-display-m text-ink">
            Design that <span className="text-signal">ships.</span>
          </p>
          <p className="mt-4 max-w-[38ch] text-body-s text-ash">
            {SITE_CONFIG.role}. Working remotely with teams across time zones.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3">
          <div>
            <p className="mb-4 font-mono text-mono-label uppercase text-ash">Site</p>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-body-s text-graphite transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/work" className="text-body-s text-graphite transition-colors hover:text-ink">
                  All projects
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-4 font-mono text-mono-label uppercase text-ash">Elsewhere</p>
            <ul className="space-y-2">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer" className="text-body-s text-graphite transition-colors hover:text-ink">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 font-mono text-mono-label uppercase text-ash">Direct</p>
            <ul className="space-y-2">
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className="text-body-s text-graphite transition-colors hover:text-ink">
                  Email
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${SITE_CONFIG.whatsapp.replace("+", "")}`} target="_blank" rel="noreferrer" className="text-body-s text-graphite transition-colors hover:text-ink">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.resume} className="text-body-s text-graphite transition-colors hover:text-ink">
                  Résumé (PDF)
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </Container>

      {/* A watermark, drawn as SVG so it reads as a graphic, not low-contrast text
          (accessibility checkers flag near-white text even when it's hidden). */}
      <div aria-hidden="true" className="select-none overflow-hidden">
        <svg viewBox="0 0 1000 136" className="block w-full text-fog" focusable="false">
          {/* textLength fits the name edge to edge at any width (SVG ignores tracking). */}
          <text
            x="4"
            y="132"
            textLength="992"
            lengthAdjust="spacing"
            fill="currentColor"
            className="font-display"
            style={{ fontSize: 164, fontWeight: 600 }}
          >
            Arqum Usmani
          </text>
        </svg>
      </div>

      <Container className="flex flex-wrap items-center justify-between gap-4 border-t-[1px] border-mist py-6">
        <div className="flex items-center gap-6">
          <p className="font-mono text-mono-label uppercase text-ash">© {year}</p>
          <Link href="/privacy" className="font-mono text-mono-label uppercase text-ash transition-colors hover:text-ink">
            Privacy
          </Link>
        </div>
        <Clock />
      </Container>
    </footer>
  );
}
