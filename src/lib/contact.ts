import { business } from '../config/business'
import { t } from '../content'

/**
 * Trimiterea formularului de contact.
 *
 * ▸ Dacă este setată variabila VITE_CONTACT_ENDPOINT (ex. Formspree, Web3Forms,
 *   un endpoint propriu), mesajul este trimis ca JSON prin POST.
 * ▸ Altfel, NU simulăm o trimitere: deschidem aplicația de email a vizitatorului
 *   cu mesajul deja completat (mailto:), iar vizitatorul apasă „Trimite”.
 *
 * Vezi README → „Formularul de contact” pentru configurare.
 */

export type ContactPayload = {
  name: string
  contact: string
  service: string
  message: string
}

export type SubmitMode = 'sent' | 'mailto'

const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()
/** Optional — required by some providers (e.g. Web3Forms `access_key`). */
const accessKey = import.meta.env.VITE_CONTACT_ACCESS_KEY?.trim()

export const isEndpointConfigured = Boolean(endpoint)

export function subjectFor(service: string) {
  return t.contact.form.emailSubject.replace('{service}', service)
}

export function buildMailto(p: ContactPayload) {
  const f = t.contact.form
  const body = [
    `${f.name.label}: ${p.name}`,
    `${f.contact.label}: ${p.contact}`,
    `${f.service.label}: ${p.service}`,
    '',
    `${f.message.label}:`,
    p.message,
  ].join('\r\n')
  return `mailto:${business.email.address}?subject=${encodeURIComponent(subjectFor(p.service))}&body=${encodeURIComponent(body)}`
}

export async function submitContact(p: ContactPayload): Promise<SubmitMode> {
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...(accessKey ? { access_key: accessKey } : {}),
        subject: subjectFor(p.service),
        nume: p.name,
        contact: p.contact,
        serviciu: p.service,
        mesaj: p.message,
      }),
    })
    if (!res.ok) throw new Error(`Contact endpoint responded ${res.status}`)
    return 'sent'
  }

  window.location.href = buildMailto(p)
  return 'mailto'
}
