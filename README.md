# Prăvălia cu Retușuri — website

Site de prezentare pentru atelierul de croitorie și retușuri din București Mall.
React 19 · Vite · TypeScript · Tailwind CSS v4 · Lucide icons. One page, Romanian, responsive.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # type-check + production build → dist/
npm run preview    # serve the production build locally
```

`dist/` is a static site — deploy it to Netlify, Vercel, Cloudflare Pages, GitHub Pages or any static host.

## Deploy (Vercel)

The repo is connected to Vercel (free Hobby plan). Vercel detects Vite automatically: build command `npm run build`, output directory `dist`. Every push to `main` redeploys the production site; other branches get preview URLs. `vercel.json` adds security headers and long-term caching for `/assets`.

### Demo mode: hidden from search engines

While this is a proposal not yet approved by the owner, the site is **not indexed** by Google and other search engines (it is still reachable by anyone with the link). When the owner approves the final version, remove the three switches:

1. `index.html` → `<meta name="robots" content="noindex, nofollow">` → `index, follow`
2. `public/robots.txt` → replace `Disallow: /` with `Allow: /`
3. `vercel.json` → delete the `X-Robots-Tag` header

## Where to edit things

| What | File |
| --- | --- |
| Phone, email, address, Maps links, opening hours | `src/config/business.ts` |
| All visible text (Romanian) incl. services list, principles, form messages | `src/content/ro.ts` |
| Photos (Unsplash IDs + alt text) | `src/config/photos.ts` |
| Colours, fonts, animations | `src/index.css` (`@theme` block) |
| SEO / Open Graph / structured data | `index.html` |

### Before going live — confirm with the owner

- [ ] **Services list** (`src/content/ro.ts` → `services.list`). The four categories are *proposed*, not verified. Edit, add or remove entries freely; the grid adapts. Each entry needs an `id`, `title`, `description`, `items` and a `photo` key from `photos.ts`. When adding a new service, add its `id` to the `ServiceId` type at the top of the same file.
- [ ] **Opening hours** (`src/config/business.ts` → `hours`). Empty on purpose, so nothing is shown. Fill it in and it appears in the contact section automatically.
- [ ] **Privacy line under the form** (`contact.form.privacy`). Confirm it matches how the owner handles enquiries, or link a proper privacy policy.
- [ ] **Domain**: once known, add `og:url` and `<link rel="canonical">` in `index.html` (there is a comment marking the spot).

Nothing else was invented: there's no company history, years of experience, awards, guarantees or reviews anywhere on the site.

## Contact form

There is no fake backend. The form validates in Romanian and then:

1. **If `VITE_CONTACT_ENDPOINT` is set** → POSTs JSON (`nume`, `contact`, `serviciu`, `mesaj`, `subject`) to that URL and shows a "Mulțumim!" success state.
2. **If it is not set (current state)** → opens the visitor's email app with a pre-filled message to `pravaliacuretusuri@gmail.com`. The visitor still has to press *Send*, and the success screen says exactly that (and shows the phone number as a fallback).

To send messages directly from the site, connect a form service:

```bash
cp .env.example .env
```

**Formspree** (simplest): create a form at formspree.io with the business email, then in `.env`:

```
VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
```

**Web3Forms**: get an access key for the business email, then:

```
VITE_CONTACT_ENDPOINT=https://api.web3forms.com/submit
VITE_CONTACT_ACCESS_KEY=your-access-key
```

Rebuild (`npm run build`) after changing `.env`. On Netlify or Vercel, set the same variables in the project's environment settings instead. The submission code is in `src/lib/contact.ts`.

## Photos

All photographs are **atmosphere images from Unsplash** (free under the Unsplash License), loaded from Unsplash's CDN with responsive `srcset`, lazy loading and automatic WebP/AVIF. They are **not** the atelier's work: the gallery says *"Fotografii cu caracter ilustrativ"* and the footer states it too. Captions describe objects ("Cusătură de mână"), never projects or clients.

When the owner has real photos of the atelier:

1. Put them in `public/photos/` (e.g. `atelier-1.jpg`, roughly 2000px on the long side, compressed).
2. In `src/config/photos.ts`, add `src: '/photos/atelier-1.jpg'` to the entry you want to replace (and update its `alt`). A local `src` takes priority over the Unsplash `id`.
3. Remove the "ilustrativ" notes from `ro.ts` (`gallery.disclaimer`, `footer.photoNote`) once **all** stock images are replaced.

## Adding English later

All copy lives in `src/content/ro.ts`, typed as `Content`. To add English:

1. Create `src/content/en.ts` with `export const en: Content = { … }`. TypeScript flags any missing key.
2. Choose the dictionary in `src/content/index.ts` (statically, by URL such as `/en`, or with a language toggle).
3. Update `<html lang>` and the meta tags in `index.html`.

## Structure

```
src/
  config/      business.ts (contact data) · photos.ts (image registry)
  content/     ro.ts (all text) · index.ts (active language)
  components/  Photo, Reveal, ContactForm, ui (ButtonLink, SectionLabel)
  sections/    Header, Hero, Intro, Marquee, Services, Gallery, Principles, Contact, Footer
  hooks/       useInView, useScrolled / useActiveSection
  lib/         contact.ts (submission) · validation.ts
```

## Accessibility & performance notes

- Semantic landmarks, one `h1`, labelled sections, skip link, visible focus styles, keyboard-operable mobile menu (focus trap, Escape to close, focus restored).
- Form: real `<label>`s, `aria-invalid` + `aria-describedby` errors, focus moves to the first invalid field, live region for the result.
- All animations respect `prefers-reduced-motion`.
- Hero image is preloaded with `fetchpriority="high"`; every other image is lazy-loaded at the size it is displayed. JS bundle ≈ 83 KB gzipped.
