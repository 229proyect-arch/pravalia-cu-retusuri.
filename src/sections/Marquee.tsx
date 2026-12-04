import { t } from '../content'

/** Slow-moving typographic ribbon between sections (decorative). */
export function Marquee() {
  const words = [...t.marquee, ...t.marquee]
  return (
    <div aria-hidden className="overflow-hidden border-y border-ink/10 bg-sand py-7 md:py-9">
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {words.map((w, i) => (
              <span key={`${copy}-${i}`} className="flex items-center">
                <span className="display px-8 text-[clamp(2rem,4.5vw,3.75rem)] whitespace-nowrap text-ink/85 italic md:px-12">
                  {w}
                </span>
                <span className="size-1.5 rotate-45 bg-umber" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
