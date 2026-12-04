import { photos, type Photo as PhotoData, type PhotoKey } from '../config/photos'

const WIDTHS = [480, 768, 1080, 1440, 1920, 2560]

export function photoUrl(id: string, width: number, quality = 72) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=${quality}`
}

type Props = {
  name: PhotoKey
  /** `sizes` attribute — how wide the image is rendered at each breakpoint. */
  sizes: string
  className?: string
  /** Above-the-fold image: load eagerly with high priority. */
  priority?: boolean
  /** Largest width to offer in srcset (keeps small slots light). */
  maxWidth?: number
  widths?: number[]
}

/**
 * Responsive, lazy-loaded photo. Fills its parent (object-cover),
 * so the parent controls the aspect ratio — no layout shift.
 */
export function Photo({ name, sizes, className = '', priority = false, maxWidth = 1920, widths }: Props) {
  const p: PhotoData = photos[name]
  const set = (widths ?? WIDTHS).filter((w) => w <= maxWidth)
  // own photo (public/photos/…) wins over the Unsplash placeholder
  const srcSet = p.src ? undefined : set.map((w) => `${photoUrl(p.id, w)} ${w}w`).join(', ')
  const focus = p.focus

  return (
    <img
      src={p.src ?? photoUrl(p.id, set[Math.min(2, set.length - 1)])}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={p.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      className={`h-full w-full object-cover ${className}`}
      style={focus ? { objectPosition: focus } : undefined}
      draggable={false}
    />
  )
}
