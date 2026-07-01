import { MessageCircle } from 'lucide-react'
import { getWhatsAppLink } from '../utils/whatsapp'

interface WhatsAppButtonProps {
  message: string
  label?: string
  variant?: 'button' | 'pill' | 'icon'
  className?: string
}

export default function WhatsAppButton({
  message,
  label = 'Chat on WhatsApp',
  variant = 'button',
  className = '',
}: WhatsAppButtonProps) {
  const href = getWhatsAppLink(message)

  if (variant === 'icon') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className={`inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald text-white transition-colors hover:bg-emerald-hover ${className}`.trim()}
      >
        <MessageCircle size={18} />
      </a>
    )
  }

  if (variant === 'pill') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-1.5 rounded-full bg-emerald-light px-3.5 py-1.5 text-sm font-medium text-emerald-hover transition-colors hover:bg-emerald hover:text-white ${className}`.trim()}
      >
        <MessageCircle size={15} />
        {label}
      </a>
    )
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`btn-whatsapp ${className}`.trim()}>
      <MessageCircle size={18} />
      {label}
    </a>
  )
}
