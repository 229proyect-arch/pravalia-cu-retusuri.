import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { t } from '../content'
import { business } from '../config/business'

export function Footer() {
  const { footer } = t
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto max-w-[90rem] px-5 pt-20 pb-10 sm:px-8 md:pt-28 lg:px-12">
        {/* Wordmark */}
        <a href="#acasa" className="block">
          <span className="display block text-[clamp(3rem,10.5vw,10.5rem)] leading-[0.88] tracking-[-0.03em]">
            Prăvălia <em className="text-sand/70">cu</em>
            <br className="sm:hidden" /> Retușuri
          </span>
        </a>
        <p className="mt-8 max-w-md font-serif text-xl text-ivory/70 italic">{footer.tagline}</p>

        <div className="mt-16 grid gap-12 border-t border-ivory/15 pt-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <nav aria-label={footer.navTitle} className="lg:col-span-3">
            <h2 className="eyebrow text-mist">{footer.navTitle}</h2>
            <ul className="mt-5 space-y-3">
              {t.nav.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link-draw text-ivory/85 hover:text-ivory">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="link-draw text-ivory/85 hover:text-ivory">
                  {t.nav.cta}
                </a>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="eyebrow text-mist">{footer.contactTitle}</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={business.phone.href} className="link-draw text-ivory/85 hover:text-ivory">
                  {business.phone.display}
                </a>
              </li>
              <li>
                <a href={business.email.href} className="link-draw break-all text-ivory/85 hover:text-ivory">
                  {business.email.display}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="eyebrow text-mist">{footer.locationTitle}</h2>
            <address className="mt-5 leading-relaxed text-ivory/85 not-italic">
              {business.address.street}
              <br />
              {business.address.venue}, {business.address.city}
              <br />
              {business.address.country}
            </address>
            <a
              href={business.maps.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-sand hover:text-ivory"
            >
              <span className="link-draw">{t.contact.directions}</span>
              <ArrowUpRight aria-hidden strokeWidth={1.25} className="size-4" />
            </a>
          </div>

          <div className="flex items-start sm:col-span-2 lg:col-span-1 lg:justify-end">
            <a
              href="#acasa"
              aria-label={footer.backToTop}
              className="group inline-flex size-12 items-center justify-center rounded-full border border-ivory/25 transition-colors hover:border-ivory hover:bg-ivory hover:text-ink"
            >
              <ArrowUp aria-hidden strokeWidth={1.25} className="size-5 transition-transform group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/15 pt-8 text-xs leading-relaxed text-mist md:flex-row md:items-start md:justify-between">
          <p>
            © {year} {business.name}. {footer.rights}
          </p>
          <p className="max-w-lg md:text-right">{footer.photoNote}</p>
        </div>
      </div>
    </footer>
  )
}
