export const ALLOWED_CV_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]

export const ALLOWED_CV_EXTENSIONS = ['.pdf', '.doc', '.docx']

export const MAX_FILE_SIZE_MB = 5
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function isValidPhone(value: string): boolean {
  const digits = value.replace(/[^\d]/g, '')
  return digits.length >= 7 && digits.length <= 15
}

export function validateFile(file: File | null): string | null {
  if (!file) return null

  const extension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase()
  const typeOk = ALLOWED_CV_TYPES.includes(file.type) || ALLOWED_CV_EXTENSIONS.includes(extension)

  if (!typeOk) {
    return 'Only PDF, DOC, and DOCX files are allowed.'
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return `File size must not exceed ${MAX_FILE_SIZE_MB}MB.`
  }

  return null
}

export type FieldErrors = Record<string, string>

interface JobSeekerFormValues {
  fullName: string
  phone: string
  email: string
  location: string
  position: string
  qualification: string
  experience: string
  skills: string
  expectedSalary: string
  availability: string
  cv: File | null
  message: string
  consent: boolean
}

export function validateJobSeekerForm(values: JobSeekerFormValues): FieldErrors {
  const errors: FieldErrors = {}

  if (!values.fullName.trim()) errors.fullName = 'Full name is required.'
  if (!values.phone.trim()) errors.phone = 'Phone number is required.'
  else if (!isValidPhone(values.phone)) errors.phone = 'Enter a valid phone number.'
  if (!values.email.trim()) errors.email = 'Email address is required.'
  else if (!isValidEmail(values.email)) errors.email = 'Enter a valid email address.'
  if (!values.location.trim()) errors.location = 'Location is required.'
  if (!values.position.trim()) errors.position = 'Position / type of job is required.'
  if (!values.qualification.trim()) errors.qualification = 'Highest qualification is required.'
  if (!values.experience.trim()) errors.experience = 'Work experience summary is required.'
  if (!values.skills.trim()) errors.skills = 'Skills are required.'
  if (!values.availability) errors.availability = 'Availability is required.'

  const fileError = validateFile(values.cv)
  if (fileError) errors.cv = fileError

  if (!values.consent) errors.consent = 'You must agree before submitting.'

  return errors
}

interface EmployerFormValues {
  companyName: string
  contactPerson: string
  phone: string
  email: string
  companyLocation: string
  jobTitle: string
  numberOfEmployees: string
  employmentType: string
  jobDescription: string
  candidateRequirements: string
  salaryRange: string
  startDate: string
  additionalNotes: string
  consent: boolean
}

export function validateEmployerForm(values: EmployerFormValues): FieldErrors {
  const errors: FieldErrors = {}

  if (!values.companyName.trim()) errors.companyName = 'Company name is required.'
  if (!values.contactPerson.trim()) errors.contactPerson = 'Contact person is required.'
  if (!values.phone.trim()) errors.phone = 'Phone number is required.'
  else if (!isValidPhone(values.phone)) errors.phone = 'Enter a valid phone number.'
  if (!values.email.trim()) errors.email = 'Email address is required.'
  else if (!isValidEmail(values.email)) errors.email = 'Enter a valid email address.'
  if (!values.companyLocation.trim()) errors.companyLocation = 'Company location is required.'
  if (!values.jobTitle.trim()) errors.jobTitle = 'Job title / position is required.'
  if (!values.numberOfEmployees.trim())
    errors.numberOfEmployees = 'Number of employees required is required.'
  if (!values.employmentType) errors.employmentType = 'Employment type is required.'
  if (!values.jobDescription.trim()) errors.jobDescription = 'Job description is required.'
  if (!values.candidateRequirements.trim())
    errors.candidateRequirements = 'Candidate requirements are required.'
  if (!values.startDate.trim()) errors.startDate = 'Expected start date is required.'

  if (!values.consent) errors.consent = 'You must agree before submitting.'

  return errors
}

interface ContactFormValues {
  fullName: string
  email: string
  phone: string
  subject: string
  message: string
}

export function validateContactForm(values: ContactFormValues): FieldErrors {
  const errors: FieldErrors = {}

  if (!values.fullName.trim()) errors.fullName = 'Full name is required.'
  if (!values.email.trim()) errors.email = 'Email address is required.'
  else if (!isValidEmail(values.email)) errors.email = 'Enter a valid email address.'
  if (values.phone.trim() && !isValidPhone(values.phone))
    errors.phone = 'Enter a valid phone number.'
  if (!values.subject.trim()) errors.subject = 'Subject is required.'
  if (!values.message.trim()) errors.message = 'Message is required.'

  return errors
}
