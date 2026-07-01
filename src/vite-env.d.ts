/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_JOB_SEEKER_FORM_ENDPOINT: string
  readonly VITE_EMPLOYER_FORM_ENDPOINT: string
  readonly VITE_CONTACT_FORM_ENDPOINT: string
  readonly VITE_WHATSAPP_NUMBER: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
