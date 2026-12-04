import { t } from '../content'

export type FormValues = {
  name: string
  contact: string
  service: string
  message: string
}

export type FormErrors = Partial<Record<keyof FormValues, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Accepts Romanian (07xx xxx xxx, +40 7xx…) and international numbers, 9–15 digits. */
export function isPhone(value: string) {
  const compact = value.replace(/[\s.\-()/]/g, '')
  return /^\+?\d{9,15}$/.test(compact)
}

export function isEmail(value: string) {
  return EMAIL.test(value.trim())
}

export function validateField(field: keyof FormValues, raw: string): string | undefined {
  const e = t.contact.form.errors
  const value = raw.trim()
  switch (field) {
    case 'name':
      if (!value) return e.nameRequired
      if (value.length < 2) return e.nameShort
      return
    case 'contact':
      if (!value) return e.contactRequired
      if (!isEmail(value) && !isPhone(value)) return e.contactInvalid
      return
    case 'service':
      if (!value) return e.serviceRequired
      return
    case 'message':
      if (!value) return e.messageRequired
      if (value.length < 10) return e.messageShort
      return
  }
}

export function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  for (const key of Object.keys(values) as (keyof FormValues)[]) {
    const msg = validateField(key, values[key])
    if (msg) errors[key] = msg
  }
  return errors
}
