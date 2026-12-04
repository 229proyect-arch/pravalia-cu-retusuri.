import type { PhotoKey } from '../config/photos'

/**
 * ─────────────────────────────────────────────────────────────
 *  TOT TEXTUL SITE-ULUI (română).
 *  Pentru o versiune în engleză: copiază fișierul ca `en.ts`,
 *  tradu valorile și păstrează aceeași structură (tipul `Content`
 *  verifică automat că nu lipsește nimic).
 * ─────────────────────────────────────────────────────────────
 */

export type ServiceId = 'pantaloni' | 'costume' | 'rochii' | 'reparatii'

export type Service = {
  id: ServiceId
  title: string
  description: string
  items: string[]
  photo: PhotoKey
}

export const ro = {
  meta: {
    skipToContent: 'Sari la conținut',
  },

  nav: {
    links: [
      { href: '#acasa', label: 'Acasă' },
      { href: '#servicii', label: 'Servicii' },
      { href: '#despre', label: 'Despre noi' },
      { href: '#contact', label: 'Contact' },
    ],
    cta: 'Solicită o ofertă',
    openMenu: 'Deschide meniul',
    closeMenu: 'Închide meniul',
    menuLabel: 'Meniu principal',
  },

  hero: {
    eyebrow: 'Atelier de croitorie & retușuri',
    /** Ultimul cuvânt este afișat în italic, ca accent editorial. */
    titleLines: ['Hainele tale merită', 'să se potrivească'],
    titleAccent: 'perfect.',
    subtitle: 'Servicii profesionale de croitorie și retușuri, realizate cu atenție la fiecare detaliu.',
    primaryCta: 'Descoperă serviciile',
    secondaryCta: 'Contactează-ne',
    scrollHint: 'Derulează',
    indexLabel: 'Ce facem',
  },

  intro: {
    label: 'Despre noi',
    titleLead: 'Detaliile fac',
    titleAccent: 'diferența.',
    body: 'Uneori, diferența dintre o haină obișnuită și una care ți se potrivește perfect stă în cele mai mici detalii. La Prăvălia cu Retușuri, acordăm atenție fiecărei modificări pentru ca hainele tale să se potrivească așa cum îți dorești.',
    locationLead: 'Ne găsești în',
    keywords: ['Croitorie', 'Retușuri', 'Ajustări', 'Reparații'],
  },

  marquee: ['Ajustări pantaloni', 'Retușuri costume', 'Modificări rochii', 'Reparații textile'],

  services: {
    label: 'Servicii',
    title: 'Serviciile noastre',
    subtitle: 'Fiecare haină merită atenția potrivită.',
    note: 'Lista este orientativă. Dacă ai nevoie de o altă modificare, scrie-ne și îți spunem dacă o putem realiza.',
    cta: 'Solicită informații',
    /**
     * ATENȚIE: categorii PROPUSE, de confirmat cu proprietarul.
     * Adaugă, șterge sau editează liber — grila se adaptează singură.
     */
    list: [
      {
        id: 'pantaloni',
        title: 'Ajustări pantaloni',
        description: 'Pentru pantaloni care cad exact cum trebuie, de la tiv până la talie.',
        items: ['Scurtare și lungire', 'Ajustarea taliei', 'Modificarea croielii'],
        photo: 'serviceTrousers',
      },
      {
        id: 'costume',
        title: 'Retușuri costume',
        description: 'Ajustări atente pentru sacouri și pantaloni de costum, ca ansamblul să-ți vină armonios.',
        items: ['Ajustarea sacourilor', 'Modificarea mânecilor', 'Ajustarea pantalonilor de costum'],
        photo: 'serviceSuits',
      },
      {
        id: 'rochii',
        title: 'Modificări rochii',
        description: 'Lungimea și croiala potrivite, pentru ca rochia să-ți vină așa cum ți-o dorești.',
        items: ['Ajustarea lungimii', 'Modificări de croială', 'Ajustări pentru o potrivire mai bună'],
        photo: 'serviceDresses',
      },
      {
        id: 'reparatii',
        title: 'Reparații textile',
        description: 'Hainele preferate merită o a doua șansă: fermoare, cusături și mici retușuri.',
        items: ['Înlocuire fermoare', 'Repararea cusăturilor', 'Modificări și retușuri diverse'],
        photo: 'serviceRepairs',
      },
    ] as Service[],
  },

  gallery: {
    label: 'Atelier',
    titleLead: 'Artă în fiecare',
    titleAccent: 'detaliu.',
    subtitle: 'Precizie, atenție și grijă pentru fiecare material.',
    disclaimer: 'Fotografii cu caracter ilustrativ · Unsplash',
    items: [
      { photo: 'galleryHandStitch', caption: 'Cusătură de mână' },
      { photo: 'gallerySwatches', caption: 'Stofe și nasturi' },
      { photo: 'galleryPresserFoot', caption: 'Mașina de cusut' },
      { photo: 'gallerySpools', caption: 'Unelte' },
      { photo: 'galleryMachine', caption: 'Tiv la mașină' },
      { photo: 'galleryRack', caption: 'Sacouri' },
    ] as { photo: PhotoKey; caption: string }[],
  },

  principles: {
    label: 'De ce noi',
    title: 'Ce contează pentru noi',
    statement: ['O haină bine ajustată', 'nu se observă.', 'Se simte.'],
    list: [
      {
        title: 'Atenție la detalii',
        text: 'Fiecare cusătură, tiv sau ajustare contează în felul în care îți vine haina.',
      },
      {
        title: 'Precizie în execuție',
        text: 'Lucrăm cu răbdare și măsură, pentru un rezultat curat și bine finisat.',
      },
      {
        title: 'Grijă pentru fiecare material',
        text: 'Fiecare țesătură are felul ei de a fi lucrată — de la lână la mătase.',
      },
      {
        title: 'Soluții adaptate fiecărei haine',
        text: 'Nu există două haine identice. Alegem împreună soluția potrivită pentru a ta.',
      },
    ],
  },

  contact: {
    label: 'Contact',
    title: 'Pregătit să oferi hainelor tale potrivirea perfectă?',
    subtitle: 'Contactează-ne și spune-ne de ce modificări ai nevoie.',
    addressLabel: 'Adresă',
    phoneLabel: 'Telefon',
    emailLabel: 'Email',
    hoursLabel: 'Program',
    directions: 'Obține indicații',
    callNow: 'Sună acum',
    form: {
      title: 'Trimite-ne un mesaj',
      name: { label: 'Nume', placeholder: 'Numele tău' },
      contact: { label: 'Telefon sau email', placeholder: 'ex. 07xx xxx xxx sau nume@email.ro' },
      service: { label: 'Tipul serviciului', placeholder: 'Alege o opțiune', other: 'Altă modificare' },
      message: {
        label: 'Mesaj',
        placeholder: 'Descrie pe scurt haina și modificarea de care ai nevoie…',
      },
      required: 'obligatoriu',
      submit: 'Trimite mesajul',
      sending: 'Se trimite…',
      privacy: 'Datele tale sunt folosite doar pentru a-ți răspunde la această solicitare.',
      errors: {
        nameRequired: 'Te rugăm să ne spui cum te numești.',
        nameShort: 'Numele trebuie să aibă cel puțin 2 caractere.',
        contactRequired: 'Te rugăm să lași un număr de telefon sau o adresă de email.',
        contactInvalid: 'Introdu un număr de telefon valid (ex. 0737 883 322) sau o adresă de email validă.',
        serviceRequired: 'Te rugăm să alegi tipul serviciului.',
        messageRequired: 'Te rugăm să ne spui de ce modificări ai nevoie.',
        messageShort: 'Mesajul este prea scurt — adaugă câteva detalii (minimum 10 caractere).',
        summary: 'Formularul conține erori. Te rugăm să verifici câmpurile marcate.',
        submit: 'Mesajul nu a putut fi trimis. Te rugăm să încerci din nou sau să ne suni.',
      },
      success: {
        sentTitle: 'Mulțumim!',
        sentBody: 'Mesajul tău a fost trimis. Revenim cu un răspuns cât mai curând.',
        mailtoTitle: 'Aproape gata.',
        mailtoBody:
          'Am pregătit mesajul în aplicația ta de email. Verifică detaliile și apasă „Trimite” pentru a-l expedia.',
        mailtoFallback: 'Nu s-a deschis nicio aplicație? Scrie-ne direct la',
        orCall: 'sau sună la',
        again: 'Trimite un alt mesaj',
      },
      emailSubject: 'Solicitare ofertă — {service}',
    },
  },

  footer: {
    tagline: 'Croitorie și retușuri, cu atenție la fiecare detaliu.',
    navTitle: 'Navigație',
    contactTitle: 'Contact',
    locationTitle: 'Locație',
    rights: 'Toate drepturile rezervate.',
    photoNote: 'Fotografiile de pe site au caracter ilustrativ (Unsplash) și nu reprezintă lucrări ale atelierului.',
    backToTop: 'Înapoi sus',
  },
}

export type Content = typeof ro
