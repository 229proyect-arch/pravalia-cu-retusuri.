import { t } from '../content'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/ui'

const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI']

export function Principles() {
  const { principles } = t

  return (
    <section aria-labelledby="principles-title" className="bg-sand">
      <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 md:py-32 lg:px-12 lg:py-40">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          {/* Statement + image */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel index="04">{principles.label}</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 id="principles-title" className="sr-only">
                {principles.title}
              </h2>
              <p className="display mt-10 text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02]">
                {principles.statement[0]}
                <br />
                {principles.statement[1]} <em className="text-umber">{principles.statement[2]}</em>
              </p>
            </Reveal>
            <Reveal variant="curtain" delay={120} className="mt-14 aspect-[4/5] w-3/4 overflow-hidden sm:w-1/2 lg:w-[72%]">
              <Photo name="principlesJacket" sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 75vw" maxWidth={1080} />
            </Reveal>
          </div>

          {/* Principles list */}
          <ol className="self-end lg:col-span-6 lg:col-start-7">
            {principles.list.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 90} className="group border-t border-ink/15 last:border-b">
                <div className="grid grid-cols-[3.25rem_1fr] gap-x-4 py-9 md:grid-cols-[5rem_1fr] md:py-11">
                  <span aria-hidden className="pt-2 font-serif text-xl text-umber italic md:text-2xl">
                    {numerals[i]}.
                  </span>
                  <div>
                    <h3 className="display text-[2rem] leading-tight transition-transform duration-700 ease-(--ease-editorial) group-hover:translate-x-1.5 md:text-[2.75rem]">
                      {p.title}
                    </h3>
                    <p className="mt-3 max-w-md leading-relaxed text-ink/75">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
