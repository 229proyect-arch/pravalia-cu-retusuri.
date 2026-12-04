import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'

type Tone = 'dark' | 'light' | 'outline-dark' | 'outline-light'

const tones: Record<Tone, string> = {
  dark: 'bg-ink text-ivory hover:bg-umber border border-ink hover:border-umber',
  light: 'bg-ivory text-ink hover:bg-sand border border-ivory hover:border-sand',
  'outline-dark': 'border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-ivory',
  'outline-light': 'border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-ink',
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  tone?: Tone
  arrow?: boolean
  children: ReactNode
}

/** Square-edged editorial button rendered as a link. */
export function ButtonLink({ tone = 'dark', arrow = true, className = '', children, ...rest }: ButtonLinkProps) {
  return (
    <a
      {...rest}
      className={`group inline-flex min-h-12 items-center justify-center gap-3 px-7 text-[0.6875rem] font-semibold tracking-[0.22em] uppercase transition-colors duration-500 ease-(--ease-editorial) ${tones[tone]} ${className}`}
    >
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden
          strokeWidth={1.25}
          className="size-4 transition-transform duration-500 ease-(--ease-editorial) group-hover:translate-x-1"
        />
      )}
    </a>
  )
}

/** Small numbered section label: "(02) — Servicii" */
export function SectionLabel({ index, children, light = false }: { index: string; children: ReactNode; light?: boolean }) {
  return (
    <p className={`eyebrow flex items-center gap-4 ${light ? 'text-mist' : 'text-umber-deep'}`}>
      <span className="font-serif text-sm tracking-normal normal-case italic">({index})</span>
      <span aria-hidden className={`h-px w-10 ${light ? 'bg-mist/50' : 'bg-umber/40'}`} />
      <span>{children}</span>
    </p>
  )
}
