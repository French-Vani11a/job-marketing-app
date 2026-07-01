import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { WHATSAPP_MESSAGES } from '../utils/whatsapp'

const QUICK_LINKS = [
  { to: '/about', label: 'About Us' },
  { to: '/job-seekers', label: 'Job Seekers' },
  { to: '/employers', label: 'Employers' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-screen-xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <img src="/logo.png" alt="ProLink Recruitment" className="h-8 w-8" />
              <span className="text-base font-bold text-gray-900">
                ProLink <span className="text-royal">Recruitment</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-gray-500">
              Connecting job seekers with the right employers through a trusted, personal
              recruitment process.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-gray-500 hover:text-royal">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-gray-500">
              <li className="flex items-start gap-2">
                <Phone size={15} className="mt-0.5 shrink-0 text-emerald" />
                <span>+263 77 123 4567</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={15} className="mt-0.5 shrink-0 text-emerald" />
                <span>info@prolinkrecruitment.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 shrink-0 text-emerald" />
                <span>Harare, Zimbabwe</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">Talk to Us</h3>
            <p className="mt-4 text-sm text-gray-500">
              Have a question? Reach us instantly on WhatsApp.
            </p>
            <div className="mt-4">
              <WhatsAppButton message={WHATSAPP_MESSAGES.general} label="Chat with Us" />
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-100 pt-6 text-center text-xs text-gray-400">
          © {year} ProLink Recruitment. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
