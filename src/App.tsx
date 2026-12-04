import { useCallback, useState } from 'react'
import { t, type ServiceId } from './content'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { Intro } from './sections/Intro'
import { Marquee } from './sections/Marquee'
import { Services } from './sections/Services'
import { Gallery } from './sections/Gallery'
import { Principles } from './sections/Principles'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'

export default function App() {
  // service chosen on a card → pre-selected in the contact form
  const [preset, setPreset] = useState<{ id: ServiceId; nonce: number } | null>(null)
  const requestService = useCallback((id: ServiceId) => setPreset({ id, nonce: Date.now() }), [])

  return (
    <>
      <a
        href="#continut"
        className="fixed top-3 left-3 z-[100] -translate-y-24 bg-ink px-4 py-3 text-sm text-ivory transition-transform focus:translate-y-0"
      >
        {t.meta.skipToContent}
      </a>
      <Header />
      <main id="continut" tabIndex={-1} className="outline-none">
        <Hero />
        <Intro />
        <Marquee />
        <Services onRequest={requestService} />
        <Gallery />
        <Principles />
        <Contact preset={preset} />
      </main>
      <Footer />
    </>
  )
}
