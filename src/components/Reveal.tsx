import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

type Props = {
  children: ReactNode
  as?: ElementType
  /** `fade` = soft rise, `curtain` = image frame opens upward. */
  variant?: 'fade' | 'curtain'
  delay?: number
  className?: string
}

export function Reveal({ children, as: Tag = 'div', variant = 'fade', delay = 0, className = '' }: Props) {
  const { ref, inView } = useInView<HTMLElement>()
  const style = { '--reveal-delay': `${delay}ms` } as CSSProperties
  const state = inView ? 'is-visible' : ''

  if (variant === 'curtain') {
    // The observed element must not carry the clip-path itself — a fully clipped
    // target never reports as intersecting — so the curtain lives on an inner layer.
    return (
      <Tag ref={ref} className={className}>
        <div className={`reveal-img h-full w-full ${state}`} style={style}>
          {children}
        </div>
      </Tag>
    )
  }

  return (
    <Tag ref={ref} className={`reveal ${state} ${className}`} style={style}>
      {children}
    </Tag>
  )
}
