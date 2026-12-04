import { ArrowRight } from 'lucide-react'
import { t, type Service, type ServiceId } from '../content'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/ui'

type Props = {
  /** Called when a visitor asks about a service — pre-selects it in the contact form. */
  onRequest: (id: ServiceId) => void
}

export function Services({ onRequest }: Props) {
  const { services } = t

  return (
    <section id="servicii" aria-labelledby="services-title" className="bg-ivory">
      <div className="mx-auto max-w-[90rem] px-5 pt-24 pb-28 sm:px-8 md:pt-32 md:pb-40 lg:px-12 lg:pt-40">
        {/* Heading */}
        <div className="grid gap-10 border-b border-ink/10 pb-14 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-20">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="02">{services.label}</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 id="services-title" className="display mt-10 text-[clamp(3rem,7vw,6.75rem)]">
                {services.title}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} className="lg:col-span-4 lg:col-start-9">
            <p className="font-serif text-[1.75rem] leading-snug text-ink italic md:text-3xl">{services.subtitle}</p>
            <p className="mt-5 text-sm leading-relaxed text-ink/70">{services.note}</p>
          </Reveal>
        </div>

        {/* Cards — two staggered columns on tablet/desktop */}
        <ul className="mt-16 grid gap-x-8 gap-y-20 md:mt-24 md:grid-cols-2 lg:gap-x-20 lg:gap-y-28">
          {services.list.map((service, i) => (
            <li key={service.id} className={i % 2 === 1 ? 'md:mt-40' : ''}>
              <ServiceCard service={service} index={i} onRequest={onRequest} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ServiceCard({ service, index, onRequest }: { service: Service; index: number } & Props) {
  const num = String(index + 1).padStart(2, '0')
  const titleId = `serviciu-${service.id}-titlu`

  return (
    <article id={`serviciu-${service.id}`} aria-labelledby={titleId} className="group">
      <a
        href="#contact"
        onClick={() => onRequest(service.id)}
        tabIndex={-1}
        aria-hidden
        className="block cursor-pointer"
      >
        <Reveal variant="curtain" className="aspect-[4/5] overflow-hidden bg-sand">
          <div className="h-full w-full transition-[scale] duration-[1600ms] ease-(--ease-editorial) group-hover:scale-[1.045]">
            <Photo name={service.photo} sizes="(min-width: 768px) 45vw, 100vw" maxWidth={1440} />
          </div>
        </Reveal>
      </a>

      <Reveal delay={100} className="mt-8 md:mt-10">
        <div className="flex items-baseline justify-between gap-6">
          <h3 id={titleId} className="display text-[2.4rem] md:text-5xl">
            {service.title}
          </h3>
          <span aria-hidden className="font-serif text-lg text-umber italic">
            {num}
          </span>
        </div>

        <p className="mt-4 max-w-md leading-relaxed text-ink/75">{service.description}</p>

        <ul className="mt-7 border-t border-ink/10">
          {service.items.map((item) => (
            <li key={item} className="flex items-center gap-4 border-b border-ink/10 py-3 text-[0.9375rem] text-ink/85">
              <span aria-hidden className="h-px w-4 bg-umber" />
              {item}
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          onClick={() => onRequest(service.id)}
          className="group/cta mt-8 inline-flex items-center gap-3 text-[0.6875rem] font-semibold tracking-[0.22em] uppercase"
        >
          <span className="link-draw pb-1">{t.services.cta}</span>
          <span className="sr-only">: {service.title}</span>
          <ArrowRight
            aria-hidden
            strokeWidth={1.25}
            className="size-4 transition-transform duration-500 group-hover/cta:translate-x-1 group-hover:translate-x-1"
          />
        </a>
      </Reveal>
    </article>
  )
}
