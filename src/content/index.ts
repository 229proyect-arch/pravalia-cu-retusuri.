import { ro } from './ro'

/**
 * Limba activă. Pentru a adăuga engleza:
 *   1. creează `en.ts` cu `export const en: Content = { ... }`
 *   2. alege aici dicționarul (sau după URL / preferința utilizatorului)
 *   3. actualizează `lang` din index.html
 */
export const t = ro

export type { Content, Service, ServiceId } from './ro'
