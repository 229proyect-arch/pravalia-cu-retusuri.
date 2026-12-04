import { useCallback, useEffect, useRef, useState } from 'react'
import { Menu, X, ArrowRight } from 'lucide-react'
import { t } from '../content'
import { business } from '../config/business'
import { useActiveSection, useScrolled } from '../hooks/useScrollState'

const sectionIds = t.nav.links.map((l) => l.href.slice(1))

export function Header() {
  const scrolled = useScrolled(40)
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const solid = scrolled || open

  const close = useCallback((restoreFocus = true) => {
    setOpen(false)
    if (restoreFocus) toggleRef.current?.focus()
  }, [])

  // Lock scroll, trap focus and close on Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    panelRef.current?.querySelector<HTMLElement>('a')?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return close()
      if (e.key !== 'Tab' || !panelRef.current) return
      const focusables = [
        toggleRef.current,
        ...panelRef.current.querySelectorAll<HTMLElement>('a, button'),
      ].filter(Boolean) as HTMLElement[]
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    // close the menu if the viewport grows to desktop
    const mq = window.matchMedia('(min-width: 1024px)')
    const onMq = () => mq.matches && close(false)

    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      document.body.style.overflow = overflow
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open, close])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,border-color,box-shadow] duration-700 ease-(--ease-editorial) ${
          solid
            ? 'border-b border-ink/10 bg-ivory/95 text-ink backdrop-blur-md supports-[backdrop-filter]:bg-ivory/85'
            : 'border-b border-transparent bg-transparent text-ivory'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:px-12">
          <a
            href="#acasa"
            className="font-serif text-[0.95rem] font-medium tracking-[0.2em] whitespace-nowrap uppercase sm:text-[1.05rem]"
            onClick={() => open && close(false)}
          >
            Prăvălia <span className="italic normal-case tracking-[0.04em]">cu</span> Retușuri
          </a>
  
          <nav aria-label={t.nav.menuLabel} className="hidden items-center gap-10 lg:flex">
            <ul className="flex items-center gap-9">
              {t.nav.links.map((link) => {
                const isActive = active === link.href.slice(1)
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={isActive ? 'true' : undefined}
                      className={`link-draw pb-1 text-[0.8125rem] font-medium tracking-[0.06em] transition-opacity ${
                        isActive ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
            <a
              href="#contact"
              className={`group inline-flex h-11 items-center gap-2.5 border px-5 text-[0.6875rem] font-semibold tracking-[0.2em] uppercase transition-colors duration-500 ${
                solid
                  ? 'border-ink bg-ink text-ivory hover:border-umber hover:bg-umber'
                  : 'border-ivory/50 text-ivory hover:border-ivory hover:bg-ivory hover:text-ink'
              }`}
            >
              {t.nav.cta}
              <ArrowRight aria-hidden strokeWidth={1.25} className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </nav>
  
          <button
            ref={toggleRef}
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => (open ? close() : setOpen(true))}
          >
            {open ? <X strokeWidth={1.25} className="size-6" /> : <Menu strokeWidth={1.25} className="size-6" />}
          </button>
        </div>
      </header>
  
        {/* Mobile menu — a sibling of <header>: the header's backdrop-filter would
            otherwise become the containing block of this fixed panel. */}
        <div
          id="mobile-menu"
          ref={panelRef}
          hidden={!open}
          className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-ivory text-ink lg:hidden"
        >
          <nav aria-label={t.nav.menuLabel} className="flex min-h-full flex-col px-5 pt-8 pb-10 sm:px-8">
            <ul className="border-t border-ink/10">
              {t.nav.links.map((link, i) => (
                <li key={link.href} className="rise border-b border-ink/10" style={{ ['--rise-delay' as string]: `${i * 60}ms` }}>
                  <a
                    href={link.href}
                    onClick={() => close(false)}
                    aria-current={active === link.href.slice(1) ? 'true' : undefined}
                    className="flex items-baseline justify-between py-5"
                  >
                    <span className="display text-[2.6rem] sm:text-5xl">{link.label}</span>
                    <span className="font-serif text-sm text-umber italic">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
  
            <a
              href="#contact"
              onClick={() => close(false)}
              className="mt-10 inline-flex min-h-13 items-center justify-center gap-3 bg-ink px-6 text-[0.6875rem] font-semibold tracking-[0.22em] text-ivory uppercase"
            >
              {t.nav.cta}
              <ArrowRight aria-hidden strokeWidth={1.25} className="size-4" />
            </a>
  
            <div className="mt-auto space-y-1.5 pt-12 text-sm text-ink/75">
              <p className="eyebrow mb-3 text-umber-deep">{business.locationLabel}</p>
              <p>
                <a href={business.phone.href} className="link-draw">
                  {business.phone.display}
                </a>
              </p>
              <p>
                <a href={business.email.href} className="link-draw break-all">
                  {business.email.display}
                </a>
              </p>
            </div>
          </nav>
        </div>
    </>
  )
}
