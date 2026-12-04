import { ArrowUpRight } from 'lucide-react'
import { t } from '../content'
import { business } from '../config/business'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/ui'

export function Intro() {
  const { intro } = t

  return (
    <section id="despre" aria-labelledby="intro-title" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[90rem] gap-16 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-44">
        {/* Text column */}
        <div className="lg:col-span-6 lg:pr-8 xl:col-span-5">
          <Reveal>
            <SectionLabel index="01">{intro.label}</SectionLabel>
          </Reveal>

          <Reveal delay={80}>
            <h2 id="intro-title" className="display mt-10 text-[clamp(3rem,7vw,6.75rem)]">
              {intro.titleLead} <em className="text-umber">{intro.titleAccent}</em>
            </h2>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-10 max-w-[34rem] text-[1.0625rem] leading-[1.85] text-ink/80 md:text-lg">{intro.body}</p>
          </Reveal>

          <Reveal delay={220}>
            <ul className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 font-serif text-xl text-ink/70 italic">
              {intro.keywords.map((k, i) => (
                <li key={k} className="flex items-center gap-4">
                  {i > 0 && <span aria-hidden className="h-px w-5 bg-umber/40" />}
                  {k}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={260}>
            <p className="mt-12 border-t border-ink/10 pt-6 text-sm leading-relaxed text-ink/70">
              {intro.locationLead}{' '}
              <a
                href={business.maps.place}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw inline-flex items-center gap-1 font-medium text-ink"
              >
                {business.address.venue}, {business.address.street}
                <ArrowUpRight aria-hidden strokeWidth={1.25} className="size-3.5" />
              </a>
            </p>
          </Reveal>

          {/* small secondary image — desktop composition */}
          <Reveal variant="curtain" delay={120} className="mt-20 hidden aspect-[4/5] w-[58%] overflow-hidden lg:block">
            <Photo name="introSilk" sizes="(min-width: 1024px) 20vw, 50vw" maxWidth={1080} />
          </Reveal>
        </div>

        {/* Image column — pushed down for an asymmetric, editorial rhythm */}
        <div className="relative lg:col-span-6 lg:col-start-7 lg:pt-40 xl:col-span-6 xl:col-start-7">
          <Reveal variant="curtain" className="aspect-[4/5] overflow-hidden lg:aspect-[3/4]">
            <Photo name="introTweed" sizes="(min-width: 1024px) 45vw, 100vw" />
          </Reveal>
          <div aria-hidden className="mt-4 hidden justify-between text-xs tracking-[0.08em] text-ink/60 lg:flex">
            <span className="font-serif text-sm italic">Prăvălia cu Retușuri</span>
            <span>{business.locationLabel}</span>
          </div>

          {/* mobile: small image overlaps the large one */}
          <Reveal
            variant="curtain"
            delay={150}
            className="relative -mt-24 ml-auto aspect-[4/5] w-1/2 overflow-hidden border-8 border-ivory sm:-mt-32 lg:hidden"
          >
            <Photo name="introSilk" sizes="50vw" maxWidth={1080} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
