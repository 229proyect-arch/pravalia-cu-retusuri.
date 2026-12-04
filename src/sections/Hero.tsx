import type { CSSProperties } from 'react'
import { MapPin } from 'lucide-react'
import { t } from '../content'
import { business } from '../config/business'
import { Photo } from '../components/Photo'
import { ButtonLink } from '../components/ui'

const delay = (ms: number) => ({ '--rise-delay': `${ms}ms` }) as CSSProperties

export function Hero() {
  const { hero } = t

  return (
    <section
      id="acasa"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-ivory"
    >
      {/* Photograph */}
      <div className="absolute inset-0 -z-10">
        <Photo name="heroCutting" priority sizes="100vw" widths={[768, 1280, 1920, 2560]} maxWidth={2560} className="hero-img" />
        {/* legibility scrims — kept soft so the photo stays the protagonist */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/30" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/55 via-ink/10 to-transparent" />
      </div>

      <div className="mx-auto flex w-full max-w-[90rem] flex-1 flex-col px-5 pt-28 pb-8 sm:px-8 lg:px-12 lg:pt-36 lg:pb-10">
        {/* Top meta row */}
        <div className="fade-in flex items-center justify-between" style={delay(200)}>
          <p className="eyebrow text-ivory/80">{hero.eyebrow}</p>
          <p className="hidden font-serif text-lg text-ivory/70 italic md:block">Calea Vitan · București</p>
        </div>

        <div className="mt-auto grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
          {/* Headline + CTAs */}
          <div className="lg:col-span-9">
            <h1 id="hero-title" className="display text-[clamp(2.75rem,8.4vw,8.5rem)] leading-[0.92]">
              {hero.titleLines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <span className="rise block" style={delay(250 + i * 120)}>
                    {line}
                  </span>
                </span>
              ))}
              <span className="block overflow-hidden pb-[0.1em]">
                <span className="rise block text-sand italic" style={delay(250 + hero.titleLines.length * 120)}>
                  {hero.titleAccent}
                </span>
              </span>
            </h1>

            <p
              className="fade-in mt-7 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg lg:mt-9"
              style={delay(800)}
            >
              {hero.subtitle}
            </p>

            <div className="fade-in mt-9 flex flex-col gap-3 xs:flex-row sm:gap-4" style={delay(950)}>
              <ButtonLink href="#servicii" tone="light">
                {hero.primaryCta}
              </ButtonLink>
              <ButtonLink href="#contact" tone="outline-light" arrow={false}>
                {hero.secondaryCta}
              </ButtonLink>
            </div>
          </div>

          {/* Editorial index of services (desktop) */}
          <nav aria-label={hero.indexLabel} className="fade-in hidden lg:col-span-3 lg:block" style={delay(1100)}>
            <p className="eyebrow mb-4 text-ivory/60">{hero.indexLabel}</p>
            <ol className="border-t border-ivory/20">
              {t.services.list.map((s, i) => (
                <li key={s.id} className="border-b border-ivory/20">
                  <a
                    href={`#serviciu-${s.id}`}
                    className="group flex items-baseline gap-4 py-3.5 text-sm text-ivory/80 transition-colors hover:text-ivory"
                  >
                    <span className="font-serif text-ivory/50 italic">0{i + 1}</span>
                    <span className="transition-transform duration-500 ease-(--ease-editorial) group-hover:translate-x-1">
                      {s.title}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        {/* Bottom bar */}
        <div
          className="fade-in mt-12 flex items-center justify-between border-t border-ivory/20 pt-5 lg:mt-14"
          style={delay(1250)}
        >
          <a
            href={business.maps.place}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 text-[0.8125rem] tracking-[0.04em] text-ivory/85 transition-colors hover:text-ivory"
          >
            <MapPin aria-hidden strokeWidth={1.25} className="size-4" />
            {business.locationLabel}
          </a>

          <a href="#despre" className="flex items-center gap-3 text-ivory/70 transition-colors hover:text-ivory">
            <span className="eyebrow hidden sm:inline">{hero.scrollHint}</span>
            <span aria-hidden className="relative block h-9 w-px overflow-hidden bg-ivory/20">
              <span className="scroll-cue absolute inset-0 bg-ivory" />
            </span>
            <span className="sr-only sm:hidden">{hero.scrollHint}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
