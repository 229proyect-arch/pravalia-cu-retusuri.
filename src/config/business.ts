/**
 * ─────────────────────────────────────────────────────────────
 *  DATE DE CONTACT — sursa unică de adevăr pentru tot site-ul.
 *  Modifică aici și schimbarea apare peste tot (header, contact,
 *  footer, formular). Nu adăuga informații neconfirmate de proprietar.
 * ─────────────────────────────────────────────────────────────
 */

const phoneE164 = '+40737883322'
const email = 'pravaliacuretusuri@gmail.com'
const mapsQuery = 'București Mall, Calea Vitan 55-59, București'

export const business = {
  name: 'Prăvălia cu Retușuri',

  phone: {
    display: '+40 737 883 322',
    href: `tel:${phoneE164}`,
  },

  email: {
    display: email,
    href: `mailto:${email}`,
    address: email,
  },

  address: {
    street: 'Calea Vitan 55-59',
    venue: 'București Mall',
    city: 'București',
    country: 'România',
  },

  /** Indicator scurt folosit în hero și în footer. */
  locationLabel: 'București Mall · București',

  maps: {
    /** Deschide Google Maps cu traseul până la atelier. */
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsQuery)}`,
    /** Deschide locația în Google Maps. */
    place: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`,
  },

  /**
   * Program de lucru — NECONFIRMAT, deci nu este afișat.
   * Completează după confirmarea cu proprietarul, ex.:
   *   [{ days: 'Luni – Duminică', hours: '10:00 – 22:00' }]
   * Secțiunea de contact îl afișează automat dacă lista nu e goală.
   */
  hours: [] as { days: string; hours: string }[],
} as const

export type Business = typeof business
