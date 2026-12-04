import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowRight, Check, ChevronDown, LoaderCircle, Mail } from 'lucide-react'
import { t, type ServiceId } from '../content'
import { business } from '../config/business'
import { submitContact, type SubmitMode } from '../lib/contact'
import { validate, validateField, type FormErrors, type FormValues } from '../lib/validation'

const OTHER = 'altceva'
const empty: FormValues = { name: '', contact: '', service: '', message: '' }
const fieldOrder: (keyof FormValues)[] = ['name', 'contact', 'service', 'message']

type Props = {
  /** Service chosen from a service card; `nonce` lets the same choice re-apply. */
  preset?: { id: ServiceId; nonce: number } | null
}

export function ContactForm({ preset }: Props) {
  const f = t.contact.form
  const uid = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const resultRef = useRef<HTMLHeadingElement>(null)

  const [values, setValues] = useState<FormValues>(empty)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')
  const [result, setResult] = useState<SubmitMode | null>(null)

  // Pre-select a service when a visitor clicks "Solicită informații" on a card
  useEffect(() => {
    if (!preset) return
    setValues((v) => ({ ...v, service: preset.id }))
    setErrors((e) => ({ ...e, service: undefined }))
  }, [preset])

  useEffect(() => {
    if (result) resultRef.current?.focus()
  }, [result])

  const serviceLabel = (id: string) =>
    id === OTHER ? f.service.other : (t.services.list.find((s) => s.id === id)?.title ?? id)

  const update = (field: keyof FormValues, value: string) => {
    setValues((v) => ({ ...v, [field]: value }))
    // live-validate once the field has been visited or the form submitted
    if (touched[field] || submitted) setErrors((e) => ({ ...e, [field]: validateField(field, value) }))
  }

  const blur = (field: keyof FormValues) => {
    setTouched((tch) => ({ ...tch, [field]: true }))
    if (values[field] || submitted) setErrors((e) => ({ ...e, [field]: validateField(field, values[field]) }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    const found = validate(values)
    setErrors(found)
    const firstInvalid = fieldOrder.find((k) => found[k])
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    setStatus('sending')
    try {
      const mode = await submitContact({
        name: values.name.trim(),
        contact: values.contact.trim(),
        service: serviceLabel(values.service),
        message: values.message.trim(),
      })
      setResult(mode)
      setStatus('idle')
    } catch {
      setStatus('error')
    }
  }

  const reset = () => {
    setValues(empty)
    setErrors({})
    setTouched({})
    setSubmitted(false)
    setResult(null)
    setStatus('idle')
  }

  if (result) {
    const sent = result === 'sent'
    return (
      <div role="status" className="flex min-h-[32rem] flex-col justify-center">
        <span className="flex size-14 items-center justify-center rounded-full border border-umber/40 text-umber">
          {sent ? <Check aria-hidden strokeWidth={1.25} className="size-6" /> : <Mail aria-hidden strokeWidth={1.25} className="size-6" />}
        </span>
        <h3 ref={resultRef} tabIndex={-1} className="display mt-6 text-5xl outline-none md:text-6xl">
          {sent ? f.success.sentTitle : f.success.mailtoTitle}
        </h3>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/80">{sent ? f.success.sentBody : f.success.mailtoBody}</p>
        {!sent && (
          <p className="mt-6 max-w-md text-sm leading-relaxed text-ink/70">
            {f.success.mailtoFallback}{' '}
            <a href={business.email.href} className="link-draw font-medium text-ink">
              {business.email.display}
            </a>{' '}
            {f.success.orCall}{' '}
            <a href={business.phone.href} className="link-draw font-medium whitespace-nowrap text-ink">
              {business.phone.display}
            </a>
            .
          </p>
        )}
        <button
          type="button"
          onClick={reset}
          className="link-draw mt-10 self-start pb-1 text-[0.6875rem] font-semibold tracking-[0.22em] uppercase"
        >
          {f.success.again}
        </button>
      </div>
    )
  }

  const errorCount = Object.values(errors).filter(Boolean).length
  const id = (k: string) => `${uid}-${k}`

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby={id('privacy')} className="flex flex-col">
      <h3 className="display text-4xl md:text-[2.75rem]">{f.title}</h3>

      <div aria-live="polite" className="sr-only">
        {submitted && errorCount > 0 ? f.errors.summary : ''}
      </div>

      <div className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2">
        <Field id={id('name')} label={f.name.label} error={errors.name}>
          <input
            id={id('name')}
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder={f.name.placeholder}
            value={values.name}
            onChange={(e) => update('name', e.target.value)}
            onBlur={() => blur('name')}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? id('name-error') : undefined}
            className={inputCls(!!errors.name)}
          />
        </Field>

        <Field id={id('contact')} label={f.contact.label} error={errors.contact}>
          <input
            id={id('contact')}
            name="contact"
            type="text"
            autoComplete="email"
            required
            placeholder={f.contact.placeholder}
            value={values.contact}
            onChange={(e) => update('contact', e.target.value)}
            onBlur={() => blur('contact')}
            aria-invalid={!!errors.contact}
            aria-describedby={errors.contact ? id('contact-error') : undefined}
            className={inputCls(!!errors.contact)}
          />
        </Field>

        <Field id={id('service')} label={f.service.label} error={errors.service} className="sm:col-span-2">
          <div className="relative">
            <select
              id={id('service')}
              name="service"
              required
              value={values.service}
              onChange={(e) => update('service', e.target.value)}
              onBlur={() => blur('service')}
              aria-invalid={!!errors.service}
              aria-describedby={errors.service ? id('service-error') : undefined}
              className={`${inputCls(!!errors.service)} cursor-pointer appearance-none pr-10 ${values.service ? '' : 'text-ink/45'}`}
            >
              <option value="" disabled>
                {f.service.placeholder}
              </option>
              {t.services.list.map((s) => (
                <option key={s.id} value={s.id} className="text-ink">
                  {s.title}
                </option>
              ))}
              <option value={OTHER} className="text-ink">
                {f.service.other}
              </option>
            </select>
            <ChevronDown
              aria-hidden
              strokeWidth={1.25}
              className="pointer-events-none absolute top-1/2 right-0 size-5 -translate-y-1/2 text-ink/60"
            />
          </div>
        </Field>

        <Field id={id('message')} label={f.message.label} error={errors.message} className="sm:col-span-2">
          <textarea
            id={id('message')}
            name="message"
            rows={5}
            required
            placeholder={f.message.placeholder}
            value={values.message}
            onChange={(e) => update('message', e.target.value)}
            onBlur={() => blur('message')}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? id('message-error') : undefined}
            className={`${inputCls(!!errors.message)} resize-y leading-relaxed`}
          />
        </Field>
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-8 border-l-2 border-[#8a3b2e] pl-4 text-sm text-[#8a3b2e]">
          {f.errors.submit}{' '}
          <a href={business.phone.href} className="font-medium underline underline-offset-4">
            {business.phone.display}
          </a>
        </p>
      )}

      <div className="mt-12 flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p id={id('privacy')} className="max-w-xs text-xs leading-relaxed text-ink/70">
          {f.privacy}
        </p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="group inline-flex min-h-13 items-center justify-center gap-3 border border-ink bg-ink px-8 text-[0.6875rem] font-semibold tracking-[0.22em] text-ivory uppercase transition-colors duration-500 hover:border-umber hover:bg-umber disabled:cursor-wait disabled:opacity-70"
        >
          {status === 'sending' ? (
            <>
              {f.sending}
              <LoaderCircle aria-hidden strokeWidth={1.5} className="size-4 animate-spin" />
            </>
          ) : (
            <>
              {f.submit}
              <ArrowRight aria-hidden strokeWidth={1.25} className="size-4 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </button>
      </div>
    </form>
  )
}

function inputCls(invalid: boolean) {
  return `block w-full rounded-none border-0 border-b bg-transparent px-0 py-3 text-[1.0625rem] text-ink placeholder:text-ink/40 transition-[border-color,box-shadow] duration-300 focus:outline-none focus-visible:outline-none ${
    invalid
      ? 'border-[#8a3b2e] focus:shadow-[0_1.5px_0_0_#8a3b2e]'
      : 'border-ink/25 hover:border-ink/50 focus:border-ink focus:shadow-[0_1.5px_0_0_var(--color-ink)]'
  }`
}

function Field({
  id,
  label,
  error,
  className = '',
  children,
}: {
  id: string
  label: string
  error?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="eyebrow block text-ink/70">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-2.5 text-[0.8125rem] leading-snug text-[#8a3b2e]">
          {error}
        </p>
      )}
    </div>
  )
}
