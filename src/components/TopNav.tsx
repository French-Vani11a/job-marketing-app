import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { WHATSAPP_MESSAGES } from '../utils/whatsapp'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/job-seekers', label: 'Job Seekers' },
  { to: '/employers', label: 'Employers' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

export default function TopNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [])

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-gray-100 bg-white shadow-sm">
      <div className="mx-auto flex h-full max-w-screen-xl items-center justify-between px-4 sm:px-6">
        <NavLink to="/" className="flex shrink-0 items-center gap-2" onClick={() => setIsMenuOpen(false)}>
          <img src="/logo.png" alt="ProLink Recruitment" className="h-8 w-8" />
          <span className="text-base font-bold text-gray-900">
            ProLink <span className="text-royal">Recruitment</span>
          </span>
        </NavLink>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => (isActive ? 'nav-pill-active' : 'nav-pill-inactive')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <WhatsAppButton message={WHATSAPP_MESSAGES.general} variant="pill" label="WhatsApp Us" />
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex items-center justify-center rounded-full p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
        className={`fixed inset-x-0 bottom-0 top-14 z-30 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isMenuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <div
        className={`fixed right-0 top-14 z-40 flex max-h-[calc(100vh-3.5rem)] w-72 max-w-[80%] transform flex-col overflow-hidden rounded-bl-2xl border-l border-b border-gray-100 bg-white/90 shadow-2xl backdrop-blur-xl transition-transform duration-300 ease-out lg:hidden ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <nav className="flex flex-col gap-1 overflow-y-auto p-4">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `${isActive ? 'nav-pill-active' : 'nav-pill-inactive'} w-full text-center`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 pt-0">
          <WhatsAppButton message={WHATSAPP_MESSAGES.general} label="WhatsApp Us" className="w-full" />
        </div>
      </div>
    </header>
  )
}
