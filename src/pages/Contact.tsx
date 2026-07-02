import { useState } from 'react'
import type { FormEvent } from 'react'
import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react'
import Card from '../components/Card'
import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'
import FormInput from '../components/FormInput'
import FormTextarea from '../components/FormTextarea'
import WhatsAppButton from '../components/WhatsAppButton'
import InnerPageHero, { PageAccent } from '../components/InnerPageHero'
import { validateContactForm, type FieldErrors } from '../utils/validation'
import { FormNotConfiguredError, submitForm } from '../utils/submitForm'
import { WHATSAPP_MESSAGES, whatsappNumber } from '../utils/whatsapp'

const CONTACT_CARDS = [
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+263 77 123 4567'],
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['info@prolinkrecruitment.com'],
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['Harare, Zimbabwe'],
  },
]

const BUSINESS_HOURS = [
  { day: 'Monday – Friday', hours: '8:00 AM – 5:00 PM' },
  { day: 'Saturday', hours: '9:00 AM – 1:00 PM' },
  { day: 'Sunday & Public Holidays', hours: 'Closed' },
]

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

type Status = 'idle' | 'submitting' | 'success' | 'error'

export default function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  function updateField<K extends keyof typeof INITIAL_VALUES>(key: K, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }))
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()

    const validationErrors = validateContactForm(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setStatus('submitting')

    const formData = new FormData()
    formData.append('full_name', values.fullName)
    formData.append('email', values.email)
    formData.append('phone', values.phone)
    formData.append('subject', values.subject)
    formData.append('message', values.message)
    formData.append('_subject', `New Enquiry: ${values.subject}`)

    try {
      await submitForm(
        import.meta.env.VITE_CONTACT_FORM_ENDPOINT,
        formData,
        import.meta.env.VITE_CONTACT_ACCESS_KEY,
      )
      setStatus('success')
      setValues(INITIAL_VALUES)
      setErrors({})
    } catch (err) {
      setStatus('error')
      setErrorMessage(err instanceof FormNotConfiguredError ? err.message : null)
    }
  }

  return (
    <div className="overflow-hidden bg-slate-950">
      <InnerPageHero
        eyebrow="Contact Us"
        title="We'd Love to Hear From You"
        subtitle="Whether you're a job seeker or an employer, reach out and our team will respond promptly."
        accent="blue"
      >
        <WhatsAppButton message={WHATSAPP_MESSAGES.general} />
      </InnerPageHero>

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#101827_0%,#152033_100%)] py-14 sm:py-20">
        <PageAccent variant="bubbles" position="left" />
        <div className="relative mx-auto max-w-screen-xl px-4 sm:px-6">
        <SectionHeader eyebrow="Get in Touch" title="Reach Us Directly" className="[&_h2]:text-white [&_span]:bg-white/10 [&_span]:text-blue-100" />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {CONTACT_CARDS.map((item) => (
            <Card key={item.title} className="border-white/10 bg-white/[0.08] p-6 text-center shadow-xl shadow-black/10 backdrop-blur-none sm:backdrop-blur">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-royal/15">
                <item.icon size={20} className="text-blue-200" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-white">{item.title}</h3>
              {item.lines.map((line) => (
                <p key={line} className="mt-1 text-sm text-slate-300">
                  {line}
                </p>
              ))}
            </Card>
          ))}
        </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#152033_0%,#0f172a_100%)] py-14 sm:py-20">
        <PageAccent variant="network" position="right" />
        <div className="relative mx-auto max-w-screen-xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <Card className="border-white/60 bg-white/95 p-6 shadow-2xl shadow-black/20 sm:p-10">
                <h2 className="text-xl font-bold text-gray-900">Send Us a Message</h2>
                <p className="mt-1.5 text-sm text-gray-500">
                  Fields marked with <span className="text-danger">*</span> are required.
                </p>

                {status === 'success' && (
                  <div className="mt-6 flex items-start gap-3 rounded-lg bg-emerald-light p-4 text-sm text-emerald-hover">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                    <p>Thank you for reaching out. We will get back to you shortly.</p>
                  </div>
                )}

                {status === 'error' && (
                  <div className="mt-6 flex items-start gap-3 rounded-lg bg-red-50 p-4 text-sm text-danger">
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                    <p>
                      {errorMessage ??
                        'Something went wrong while sending your message. Please try again, or reach us directly on WhatsApp.'}
                    </p>
                  </div>
                )}

                <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
                  <div className="form-grid">
                    <FormInput
                      label="Full Name"
                      name="fullName"
                      required
                      value={values.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      error={errors.fullName}
                      placeholder="Your name"
                    />
                    <FormInput
                      label="Email Address"
                      name="email"
                      type="email"
                      required
                      value={values.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      error={errors.email}
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className="form-grid">
                    <FormInput
                      label="Phone Number"
                      name="phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      error={errors.phone}
                      placeholder="Optional"
                    />
                    <FormInput
                      label="Subject"
                      name="subject"
                      required
                      value={values.subject}
                      onChange={(e) => updateField('subject', e.target.value)}
                      error={errors.subject}
                      placeholder="What is this regarding?"
                    />
                  </div>

                  <FormTextarea
                    label="Message"
                    name="message"
                    required
                    rows={5}
                    value={values.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    error={errors.message}
                    placeholder="Write your message here"
                  />

                  <Button type="submit" variant="primary" fullWidth loading={status === 'submitting'}>
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </Card>
            </div>

            <div className="space-y-6 lg:col-span-2">
              <Card className="border-white/10 bg-white/[0.08] p-7 shadow-xl shadow-black/10 backdrop-blur-none sm:backdrop-blur">
                <div className="flex items-center gap-2.5">
                  <Clock size={18} className="text-blue-200" />
                  <h3 className="text-base font-semibold text-white">Business Hours</h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {BUSINESS_HOURS.map((item) => (
                    <li key={item.day} className="flex justify-between text-sm text-slate-300">
                      <span>{item.day}</span>
                      <span className="font-medium text-white">{item.hours}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="border-emerald/20 bg-emerald/15 p-7 shadow-xl shadow-emerald/10 backdrop-blur-none sm:backdrop-blur">
                <h3 className="text-base font-semibold text-white">Prefer WhatsApp?</h3>
                <p className="mt-2 text-sm text-slate-300">
                  Message us directly at{' '}
                  <span className="font-medium text-white">+{whatsappNumber || '263XXXXXXXXX'}</span>{' '}
                  for a quick response.
                </p>
                <div className="mt-4">
                  <WhatsAppButton message={WHATSAPP_MESSAGES.general} />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
