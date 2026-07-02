/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_JOB_SEEKER_FORM_ENDPOINT: string
  readonly VITE_EMPLOYER_FORM_ENDPOINT: string
  readonly VITE_CONTACT_FORM_ENDPOINT: string
  readonly VITE_WHATSAPP_NUMBER: string
  /** Only needed when using Web3Forms, which routes by access key rather than a unique URL. */
  readonly VITE_JOB_SEEKER_ACCESS_KEY: string
  readonly VITE_EMPLOYER_ACCESS_KEY: string
  readonly VITE_CONTACT_ACCESS_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
