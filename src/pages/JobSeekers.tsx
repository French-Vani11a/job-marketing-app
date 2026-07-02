import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  Gauge,
  Network,
  Send,
  ShieldCheck,
} from 'lucide-react'
import Card from '../components/Card'
import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'
import FormInput from '../components/FormInput'
import FormTextarea from '../components/FormTextarea'
import FormSelect from '../components/FormSelect'
import WhatsAppButton from '../components/WhatsAppButton'
import InnerPageHero, { PageAccent } from '../components/InnerPageHero'
import { validateJobSeekerForm, type FieldErrors } from '../utils/validation'
import { FormNotConfiguredError, submitForm } from '../utils/submitForm'
import { WHATSAPP_MESSAGES } from '../utils/whatsapp'

const BENEFITS = [
  {
    icon: Network,
    title: 'Wide Employer Network',
    text: 'Get access to employers across multiple industries actively looking to hire.',
  },
  {
    icon: Gauge,
    title: 'Free & Fast',
    text: 'Submitting your details is completely free, and our team reviews applications quickly.',
  },
  {
    icon: ShieldCheck,
    title: 'Confidential',
    text: 'Your information is handled discreetly and only shared with your consent.',
  },
  {
    icon: Eye,
    title: 'Personal Follow-Up',
    text: "We reach out to you directly when a suitable opportunity becomes available.",
  },
]

const AVAILABILITY_OPTIONS = [
  { value: 'Immediate', label: 'Immediate' },
  { value: '1 week', label: '1 week' },
  { value: '2 weeks', label: '2 weeks' },
  { value: '1 month', label: '1 month' },
]

const INITIAL_VALUES = {
  fullName: '',
  phone: '',
  email: '',
  location: '',
  position: '',
  qualification: '',
  experience: '',
  skills: '',
  expectedSalary: '',
  availability: '',
  message: '',
  consent: false,
}

type Status = 'idle' | 'submitting' | 'success' | 'error'

export default function JobSeekers() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  function updateField<K extends keyof typeof INITIAL_VALUES>(key: K, value: (typeof INITIAL_VALUES)[K]) {
    setValues((prev) => ({ ...prev, [key]: value }))
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()

    const validationErrors = validateJobSeekerForm(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setStatus('submitting')

    const formData = new FormData()
    formData.append('full_name', values.fullName)
    formData.append('phone', values.phone)
    formData.append('email', values.email)
    formData.append('location', values.location)
    formData.append('position', values.position)
    formData.append('qualification', values.qualification)
    formData.append('experience', values.experience)
    formData.append('skills', values.skills)
    formData.append('expected_salary', values.expectedSalary)
    formData.append('availability', values.availability)
    formData.append('message', values.message)
    formData.append('_subject', `New Job Seeker Application: ${values.fullName}`)
    formData.append('subject', `New Job Seeker Application: ${values.fullName}`)

    try {
      await submitForm(
        import.meta.env.VITE_JOB_SEEKER_FORM_ENDPOINT,
        formData,
        import.meta.env.VITE_JOB_SEEKER_ACCESS_KEY,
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
        eyebrow="Job Seekers"
        title="Looking for Employment?"
        subtitle="Submit your details below, then send us your CV on WhatsApp or email, and our recruitment team will contact you when suitable opportunities become available."
        accent="blue"
      >
        <WhatsAppButton message={WHATSAPP_MESSAGES.jobSeeker} label="Enquire on WhatsApp" />
      </InnerPageHero>

      <div className="flex flex-col">
      <section className="relative order-2 overflow-hidden bg-[linear-gradient(180deg,#101827_0%,#152033_100%)] py-14 sm:order-1 sm:py-20">
        <PageAccent variant="network" position="left" />
        <div className="relative mx-auto max-w-screen-xl px-4 sm:px-6">
        <SectionHeader eyebrow="Why Submit Your Details" title="Benefits for Job Seekers" className="[&_h2]:text-white [&_span]:bg-white/10 [&_span]:text-blue-100" />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit) => (
            <Card key={benefit.title} className="border-white/10 bg-white/[0.08] p-6 shadow-xl shadow-black/10 backdrop-blur-none sm:backdrop-blur">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald/15">
                <benefit.icon size={20} className="text-emerald-200" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-white">{benefit.title}</h3>
              <p className="mt-1.5 text-sm text-slate-300">{benefit.text}</p>
            </Card>
          ))}
        </div>
        </div>
      </section>

      <section className="relative order-1 overflow-hidden bg-[linear-gradient(180deg,#152033_0%,#0f172a_100%)] py-14 sm:order-2 sm:py-20">
        <PageAccent variant="badge" position="right" />
        <div className="relative mx-auto max-w-screen-md px-4 sm:px-6">
          <Card className="border-white/60 bg-white/95 p-6 shadow-2xl shadow-black/20 sm:p-10">
            <h2 className="text-xl font-bold text-gray-900">Submit Your Details</h2>
            <p className="mt-1.5 text-sm text-gray-500">
              Fields marked with <span className="text-danger">*</span> are required.
            </p>

            {status === 'success' && (
              <div className="mt-6 flex items-start gap-3 rounded-lg bg-emerald-light p-4 text-sm text-emerald-hover">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                <p>
                  Thank you! Your details have been submitted successfully. Our recruitment team
                  will be in touch when a suitable opportunity comes up.
                </p>
              </div>
            )}

            {status === 'error' && (
              <div className="mt-6 flex items-start gap-3 rounded-lg bg-red-50 p-4 text-sm text-danger">
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                <p>
                  {errorMessage ??
                    'Something went wrong while submitting your details. Please try again, or reach us directly on WhatsApp.'}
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
                  placeholder="e.g. Tendai Moyo"
                />
                <FormInput
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  required
                  value={values.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  error={errors.phone}
                  placeholder="e.g. +263 77 123 4567"
                />
              </div>

              <div className="form-grid">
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
                <FormInput
                  label="Location"
                  name="location"
                  required
                  value={values.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  error={errors.location}
                  placeholder="e.g. Harare"
                />
              </div>

              <div className="form-grid">
                <FormInput
                  label="Position / Type of Job Looking For"
                  name="position"
                  required
                  value={values.position}
                  onChange={(e) => updateField('position', e.target.value)}
                  error={errors.position}
                  placeholder="e.g. Administrator, Driver, Sales Rep"
                />
                <FormInput
                  label="Highest Qualification"
                  name="qualification"
                  required
                  value={values.qualification}
                  onChange={(e) => updateField('qualification', e.target.value)}
                  error={errors.qualification}
                  placeholder="e.g. National Diploma in Marketing"
                />
              </div>

              <FormTextarea
                label="Work Experience Summary"
                name="experience"
                required
                value={values.experience}
                onChange={(e) => updateField('experience', e.target.value)}
                error={errors.experience}
                placeholder="Briefly summarise your relevant work experience"
              />

              <FormTextarea
                label="Skills"
                name="skills"
                required
                rows={3}
                value={values.skills}
                onChange={(e) => updateField('skills', e.target.value)}
                error={errors.skills}
                placeholder="List your key skills, separated by commas"
              />

              <div className="form-grid">
                <FormInput
                  label="Expected Salary"
                  name="expectedSalary"
                  value={values.expectedSalary}
                  onChange={(e) => updateField('expectedSalary', e.target.value)}
                  error={errors.expectedSalary}
                  placeholder="Optional"
                />
                <FormSelect
                  label="Availability"
                  name="availability"
                  required
                  options={AVAILABILITY_OPTIONS}
                  value={values.availability}
                  onChange={(e) => updateField('availability', e.target.value)}
                  error={errors.availability}
                />
              </div>

              <div className="rounded-lg border border-royal/20 bg-royal-light p-4">
                <p className="flex items-start gap-2 text-sm text-gray-700">
                  <Send size={16} className="mt-0.5 shrink-0 text-royal" />
                  <span>
                    <strong className="font-semibold text-gray-900">Have a CV?</strong> Submit
                    this form first, then send your CV to us directly on WhatsApp or by email so
                    we can attach it to your application.
                  </span>
                </p>
                <div className="mt-3">
                  <WhatsAppButton
                    message={WHATSAPP_MESSAGES.jobSeeker}
                    label="Send CV on WhatsApp"
                    variant="pill"
                  />
                </div>
              </div>

              <FormTextarea
                label="Additional Message"
                name="message"
                rows={3}
                value={values.message}
                onChange={(e) => updateField('message', e.target.value)}
                placeholder="Anything else you'd like us to know? (optional)"
              />

              <label className="flex items-start gap-3 text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={values.consent}
                  onChange={(e) => updateField('consent', e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-royal focus:ring-royal/30"
                />
                <span>
                  I agree that my information may be stored and used for recruitment purposes.
                </span>
              </label>
              {errors.consent && <p className="text-xs text-danger">{errors.consent}</p>}

              <Button type="submit" variant="primary" fullWidth loading={status === 'submitting'}>
                {status === 'submitting' ? 'Submitting...' : 'Submit My Details'}
              </Button>
            </form>
          </Card>
        </div>
      </section>
      </div>
    </div>
  )
}
