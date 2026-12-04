/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL where the contact form POSTs JSON (Formspree, Web3Forms, own API…). */
  readonly VITE_CONTACT_ENDPOINT?: string
  /** Optional access key some form providers require (e.g. Web3Forms). */
  readonly VITE_CONTACT_ACCESS_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
