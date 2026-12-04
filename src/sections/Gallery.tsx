import { t } from '../content'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/ui'

/**
 * Asymmetric editorial layout. Position N in `t.gallery.items` uses layout N.
 * Mobile: 2-column mosaic. Desktop: 12-column grid with offsets.
 */
const layout = [
  { cell: 'col-span-2 lg:col-span-7', frame: 'aspect-[3/2]', sizes: '(min-width:1024px) 58vw, 100vw' },
  { cell: 'col-span-1 lg:col-span-4 lg:col-start-9 lg:mt-40', frame: 'aspect-[3/4]', sizes: '(min-width:1024px) 33vw, 50vw' },
  { cell: 'col-span-1 mt-12 lg:col-span-4 lg:col-start-2 lg:-mt-44', frame: 'aspect-[4/5]', sizes: '(min-width:1024px) 33vw, 50vw' },
  { cell: 'col-span-1 lg:col-span-3 lg:col-start-6 lg:-mt-8', frame: 'aspect-[3/4]', sizes: '(min-width:1024px) 25vw, 50vw' },
  { cell: 'col-span-1 mt-12 lg:col-span-3 lg:col-start-10 lg:mt-16', frame: 'aspect-[4/5]', sizes: '(min-width:1024px) 25vw, 50vw' },
  { cell: 'col-span-2 lg:col-span-8 lg:col-start-3 lg:mt-8', frame: 'aspect-[16/9] lg:aspect-[21/9]', sizes: '(min-width:1024px) 67vw, 100vw' },
]

export function Gallery() {
  const { gallery } = t

  return (
    <section aria-labelledby="gallery-title" className="overflow-hidden bg-ink text-ivory">
      <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 md:py-32 lg:px-12 lg:py-44">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel index="03" light>
                {gallery.label}
              </SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 id="gallery-title" className="display mt-10 text-[clamp(3rem,8vw,8rem)]">
                {gallery.titleLead} <em className="text-sand/80">{gallery.titleAccent}</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} className="lg:col-span-4">
            <p className="max-w-sm text-lg leading-relaxed text-ivory/75 lg:ml-auto">{gallery.subtitle}</p>
          </Reveal>
        </div>

        <ul className="mt-20 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 md:mt-28 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
          {gallery.items.map((item, i) => {
            const l = layout[i % layout.length]
            return (
              <li key={item.photo} className={l.cell}>
                <figure className="group">
                  <Reveal variant="curtain" delay={(i % 3) * 90} className={`${l.frame} overflow-hidden bg-ivory/5`}>
                    <div className="h-full w-full transition-[scale] duration-[1600ms] ease-(--ease-editorial) group-hover:scale-[1.04]">
                      <Photo name={item.photo} sizes={l.sizes} maxWidth={1920} />
                    </div>
                  </Reveal>
                  <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-0.5 text-xs tracking-[0.06em] text-mist">
                    <span className="font-serif text-sm whitespace-nowrap italic">fig. {String(i + 1).padStart(2, '0')}</span>
                    <span aria-hidden className="hidden h-px w-4 self-center bg-mist/40 sm:block" />
                    <span>{item.caption}</span>
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ul>

        <p className="mt-16 text-right text-[0.6875rem] tracking-[0.12em] text-mist uppercase">{gallery.disclaimer}</p>
      </div>
    </section>
  )
}
