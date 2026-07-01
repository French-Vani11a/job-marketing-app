const RAW_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || ''

/** Digits-only WhatsApp number, e.g. 263771234567 */
export const whatsappNumber = RAW_NUMBER.replace(/\D/g, '')

export const WHATSAPP_MESSAGES = {
  jobSeeker: 'Hello, I am looking for a job. I would like to submit my details.',
  employer: 'Hello, we are looking for employees. I would like to submit a staffing request.',
  general: 'Hello, I would like to enquire about your recruitment services.',
} as const

export type WhatsAppMessageKey = keyof typeof WHATSAPP_MESSAGES

export function getWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${whatsappNumber}?text=${encoded}`
}
