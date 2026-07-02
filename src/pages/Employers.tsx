import { useState } from 'react'
import type { FormEvent } from 'react'
import { AlertCircle, CheckCircle2, Clock3, Filter, ShieldCheck, Users } from 'lucide-react'
import Card from '../components/Card'
import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'
import FormInput from '../components/FormInput'
import FormTextarea from '../components/FormTextarea'
import FormSelect from '../components/FormSelect'
import WhatsAppButton from '../components/WhatsAppButton'
import InnerPageHero, { PageAccent } from '../components/InnerPageHero'
import { validateEmployerForm, type FieldErrors } from '../utils/validation'
import { FormNotConfiguredError, submitForm } from '../utils/submitForm'
import { WHATSAPP_MESSAGES } from '../utils/whatsapp'

const BENEFITS = [
  {
    icon: Filter,
    title: 'Pre-Screened Candidates',
    text: 'We shortlist candidates so you only spend time interviewing suitable applicants.',
  },
  {
    icon: Clock3,
    title: 'Save Time',
    text: 'Let us handle sourcing and screening while you focus on running your business.',
  },
  {
    icon: Users,
    title: 'Access to a Talent Pool',
    text: 'Tap into our growing network of job seekers across multiple industries.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable Support',
    text: 'We stay involved throughout the process to help you make the right hire.',
  },
]

const EMPLOYMENT_TYPES = [
  { value: 'Full-time', label: 'Full-time' },
  { value: 'Part-time', label: 'Part-time' },
  { value: 'Contract', label: 'Contract' },
  { value: 'Temporary', label: 'Temporary' },
  { value: 'Internship', label: 'Internship' },
]

const INITIAL_VALUES = {
  companyName: '',
  contactPerson: '',
  phone: '',
  email: '',
  companyLocation: '',
  jobTitle: '',
  numberOfEmployees: '',
  employmentType: '',
  jobDescription: '',
  candidateRequirements: '',
  salaryRange: '',
  startDate: '',
  additionalNotes: '',
  consent: false,
}

type Status = 'idle' | 'submitting' | 'success' | 'error'

export default function Employers() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  function updateField<K extends keyof typeof INITIAL_VALUES>(key: K, value: (typeof INITIAL_VALUES)[K]) {
    setValues((prev) => ({ ...prev, [key]: value }))
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()

    const validationErrors = validateEmployerForm(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setStatus('submitting')

    const formData = new FormData()
    formData.append('company_name', values.companyName)
    formData.append('contact_person', values.contactPerson)
    formData.append('phone', values.phone)
    formData.append('email', values.email)
    formData.append('company_location', values.companyLocation)
    formData.append('job_title', values.jobTitle)
    formData.append('number_of_employees', values.numberOfEmployees)
    formData.append('employment_type', values.employmentType)
    formData.append('job_description', values.jobDescription)
    formData.append('candidate_requirements', values.candidateRequirements)
    formData.append('salary_range', values.salaryRange)
    formData.append('start_date', values.startDate)
    formData.append('additional_notes', values.additionalNotes)
    formData.append('_subject', `New Staffing Request: ${values.companyName}`)
    formData.append('subject', `New Staffing Request: ${values.companyName}`)

    try {
      await submitForm(
        import.meta.env.VITE_EMPLOYER_FORM_ENDPOINT,
        formData,
        import.meta.env.VITE_EMPLOYER_ACCESS_KEY,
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
        eyebrow="Employers"
        title="Looking for Reliable Employees?"
        subtitle="Send us your staffing requirements and our recruitment team will assist you in finding suitable candidates."
        accent="emerald"
      >
        <WhatsAppButton message={WHATSAPP_MESSAGES.employer} label="Enquire on WhatsApp" />
      </InnerPageHero>

      <div className="flex flex-col">
      <section className="relative order-2 overflow-hidden bg-[linear-gradient(180deg,#101827_0%,#152033_100%)] py-14 sm:order-1 sm:py-20">
        <PageAccent variant="network" position="right" />
        <div className="relative mx-auto max-w-screen-xl px-4 sm:px-6">
        <SectionHeader eyebrow="Why Use Our Agency" title="Benefits for Employers" className="[&_h2]:text-white [&_span]:bg-white/10 [&_span]:text-emerald-100" />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit) => (
            <Card key={benefit.title} className="border-white/10 bg-white/[0.08] p-6 shadow-xl shadow-black/10 backdrop-blur-none sm:backdrop-blur">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-royal/15">
                <benefit.icon size={20} className="text-blue-200" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-white">{benefit.title}</h3>
              <p className="mt-1.5 text-sm text-slate-300">{benefit.text}</p>
            </Card>
          ))}
        </div>
        </div>
      </section>

      <section className="relative order-1 overflow-hidden bg-[linear-gradient(180deg,#152033_0%,#0f172a_100%)] py-14 sm:order-2 sm:py-20">
        <PageAccent variant="badge" position="left" />
        <div className="relative mx-auto max-w-screen-md px-4 sm:px-6">
          <Card className="border-white/60 bg-white/95 p-6 shadow-2xl shadow-black/20 sm:p-10">
            <h2 className="text-xl font-bold text-gray-900">Submit a Staffing Request</h2>
            <p className="mt-1.5 text-sm text-gray-500">
              Fields marked with <span className="text-danger">*</span> are required.
            </p>

            {status === 'success' && (
              <div className="mt-6 flex items-start gap-3 rounded-lg bg-emerald-light p-4 text-sm text-emerald-hover">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                <p>
                  Thank you! Your staffing request has been submitted. Our recruitment team will
                  be in touch shortly to discuss suitable candidates.
                </p>
              </div>
            )}

            {status === 'error' && (
              <div className="mt-6 flex items-start gap-3 rounded-lg bg-red-50 p-4 text-sm text-danger">
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                <p>
                  {errorMessage ??
                    'Something went wrong while submitting your request. Please try again, or reach us directly on WhatsApp.'}
                </p>
              </div>
            )}

            <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <FormInput
                  label="Company Name"
                  name="companyName"
                  required
                  value={values.companyName}
                  onChange={(e) => updateField('companyName', e.target.value)}
                  error={errors.companyName}
                  placeholder="e.g. Sunrise Logistics"
                />
                <FormInput
                  label="Contact Person"
                  name="contactPerson"
                  required
                  value={values.contactPerson}
                  onChange={(e) => updateField('contactPerson', e.target.value)}
                  error={errors.contactPerson}
                  placeholder="Full name"
                />
              </div>

              <div className="form-grid">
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
                <FormInput
                  label="Email Address"
                  name="email"
                  type="email"
                  required
                  value={values.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  error={errors.email}
                  placeholder="you@company.com"
                />
              </div>

              <FormInput
                label="Company Location"
                name="companyLocation"
                required
                value={values.companyLocation}
                onChange={(e) => updateField('companyLocation', e.target.value)}
                error={errors.companyLocation}
                placeholder="e.g. Harare, Zimbabwe"
              />

              <div className="form-grid">
                <FormInput
                  label="Job Title / Position Required"
                  name="jobTitle"
                  required
                  value={values.jobTitle}
                  onChange={(e) => updateField('jobTitle', e.target.value)}
                  error={errors.jobTitle}
                  placeholder="e.g. Warehouse Supervisor"
                />
                <FormInput
                  label="Number of Employees Required"
                  name="numberOfEmployees"
                  type="number"
                  min={1}
                  required
                  value={values.numberOfEmployees}
                  onChange={(e) => updateField('numberOfEmployees', e.target.value)}
                  error={errors.numberOfEmployees}
                  placeholder="e.g. 2"
                />
              </div>

              <FormSelect
                label="Employment Type"
                name="employmentType"
                required
                options={EMPLOYMENT_TYPES}
                value={values.employmentType}
                onChange={(e) => updateField('employmentType', e.target.value)}
                error={errors.employmentType}
              />

              <FormTextarea
                label="Job Description"
                name="jobDescription"
                required
                value={values.jobDescription}
                onChange={(e) => updateField('jobDescription', e.target.value)}
                error={errors.jobDescription}
                placeholder="Describe the role and key responsibilities"
              />

              <FormTextarea
                label="Candidate Requirements"
                name="candidateRequirements"
                required
                value={values.candidateRequirements}
                onChange={(e) => updateField('candidateRequirements', e.target.value)}
                error={errors.candidateRequirements}
                placeholder="Qualifications, experience, and skills required"
              />

              <div className="form-grid">
                <FormInput
                  label="Salary Range"
                  name="salaryRange"
                  value={values.salaryRange}
                  onChange={(e) => updateField('salaryRange', e.target.value)}
                  error={errors.salaryRange}
                  placeholder="Optional"
                />
                <FormInput
                  label="Expected Start Date"
                  name="startDate"
                  type="date"
                  required
                  value={values.startDate}
                  onChange={(e) => updateField('startDate', e.target.value)}
                  error={errors.startDate}
                />
              </div>

              <FormTextarea
                label="Additional Notes"
                name="additionalNotes"
                rows={3}
                value={values.additionalNotes}
                onChange={(e) => updateField('additionalNotes', e.target.value)}
                placeholder="Anything else we should know? (optional)"
              />

              <label className="flex items-start gap-3 text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={values.consent}
                  onChange={(e) => updateField('consent', e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-royal focus:ring-royal/30"
                />
                <span>I agree to be contacted regarding this staffing request.</span>
              </label>
              {errors.consent && <p className="text-xs text-danger">{errors.consent}</p>}

              <Button type="submit" variant="primary" fullWidth loading={status === 'submitting'}>
                {status === 'submitting' ? 'Submitting...' : 'Submit Staffing Request'}
              </Button>
            </form>
          </Card>
        </div>
      </section>
      </div>
    </div>
  )
}
