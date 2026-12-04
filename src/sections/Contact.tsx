import type { ReactNode } from 'react'
import { ArrowUpRight, Navigation, Phone } from 'lucide-react'
import { t, type ServiceId } from '../content'
import { business } from '../config/business'
import { ContactForm } from '../components/ContactForm'
import { Reveal } from '../components/Reveal'
import { ButtonLink, SectionLabel } from '../components/ui'

type Props = { preset: { id: ServiceId; nonce: number } | null }

export function Contact({ preset }: Props) {
  const { contact } = t
  const { address } = business

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ivory">
      <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 md:py-32 lg:px-12 lg:py-40">
        <Reveal>
          <SectionLabel index="05">{contact.label}</SectionLabel>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <Reveal delay={80} className="lg:col-span-9">
            <h2 id="contact-title" className="display text-[clamp(2.75rem,6.4vw,6.25rem)]">
              {contact.title}
            </h2>
          </Reveal>
          <Reveal delay={140} className="lg:col-span-6">
            <p className="text-lg leading-relaxed text-ink/75 md:text-xl">{contact.subtitle}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12 lg:gap-8">
          {/* Details */}
          <Reveal className="lg:col-span-5 lg:pr-10">
            <dl className="border-t border-ink/10">
              <Detail label={contact.addressLabel}>
                <a
                  href={business.maps.place}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-2"
                >
                  <span>
                    {address.street},
                    <br />
                    {address.venue}, {address.city}
                    <span className="sr-only">, {address.country}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    strokeWidth={1.25}
                    className="mt-1.5 size-4 shrink-0 text-umber transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </Detail>
              <Detail label={contact.phoneLabel}>
                <a href={business.phone.href} className="link-draw">
                  {business.phone.display}
                </a>
              </Detail>
              <Detail label={contact.emailLabel}>
                <a href={business.email.href} className="link-draw text-[1.35rem] md:text-[1.6rem]">
                  {business.email.display.split('@')[0]}
                  <wbr />@{business.email.display.split('@')[1]}
                </a>
              </Detail>
              {business.hours.length > 0 && (
                <Detail label={contact.hoursLabel}>
                  {business.hours.map((h) => (
                    <span key={h.days} className="block">
                      {h.days}: {h.hours}
                    </span>
                  ))}
                </Detail>
              )}
            </dl>

            <div className="mt-10 flex flex-col gap-3 xs:flex-row">
              <ButtonLink href={business.phone.href} tone="dark" arrow={false}>
                <span className="inline-flex items-center gap-2.5">
                  <Phone aria-hidden strokeWidth={1.25} className="size-4" />
                  {contact.callNow}
                </span>
              </ButtonLink>
              <ButtonLink
                href={business.maps.directions}
                target="_blank"
                rel="noopener noreferrer"
                tone="outline-dark"
                arrow={false}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Navigation aria-hidden strokeWidth={1.25} className="size-4" />
                  {contact.directions}
                </span>
              </ButtonLink>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120} className="border border-ink/10 bg-[#fbfaf7] p-6 sm:p-10 lg:col-span-7 lg:p-14">
            <ContactForm preset={preset} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-2 border-b border-ink/10 py-7 sm:grid-cols-[8rem_1fr] sm:gap-6">
      <dt className="eyebrow pt-2 text-umber-deep">{label}</dt>
      <dd className="font-serif text-[1.65rem] leading-snug text-ink md:text-[1.85rem]">{children}</dd>
    </div>
  )
}
