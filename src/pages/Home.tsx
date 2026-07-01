import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  ClipboardCheck,
  Factory,
  HeartHandshake,
  Landmark,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
  Truck,
  UserCheck,
  Users,
  Wrench,
  Zap,
} from 'lucide-react'
import Card from '../components/Card'
import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'
import WhatsAppButton from '../components/WhatsAppButton'
import FAQAccordion from '../components/FAQAccordion'
import { WHATSAPP_MESSAGES } from '../utils/whatsapp'

const WHY_CHOOSE_US = [
  {
    icon: UserCheck,
    title: 'Experienced Recruiters',
    description: 'A dedicated team with deep knowledge of the local job market and hiring trends.',
  },
  {
    icon: Zap,
    title: 'Fast Turnaround',
    description: 'We move quickly to match candidates and vacancies without compromising quality.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Candidates',
    description: 'Every candidate profile is reviewed before being put forward to an employer.',
  },
  {
    icon: HeartHandshake,
    title: 'Personalised Service',
    description: 'We take the time to understand your goals, not just tick boxes on a form.',
  },
  {
    icon: Award,
    title: 'Wide Industry Network',
    description: 'Strong relationships with employers and job seekers across multiple sectors.',
  },
  {
    icon: ClipboardCheck,
    title: 'Confidential Process',
    description: 'Your personal and company information is handled with strict confidentiality.',
  },
]

const INDUSTRIES = [
  { icon: ShoppingBag, label: 'Retail & Hospitality' },
  { icon: Factory, label: 'Manufacturing' },
  { icon: Wrench, label: 'Construction & Trades' },
  { icon: Landmark, label: 'Finance & Accounting' },
  { icon: Stethoscope, label: 'Healthcare' },
  { icon: Truck, label: 'Logistics & Transport' },
  { icon: Building2, label: 'Admin & Office Support' },
  { icon: Briefcase, label: 'Sales & Marketing' },
]

const FAQ_PREVIEW = [
  {
    question: 'Do job seekers pay to submit their details?',
    answer:
      'No. It is completely free for job seekers to submit their details and CV to us.',
  },
  {
    question: 'How long does it take to be contacted?',
    answer:
      'Our team reviews new submissions regularly and will reach out as soon as a suitable opportunity or candidate becomes available.',
  },
  {
    question: 'Can employers request temporary or contract workers?',
    answer:
      'Yes. We assist with full-time, part-time, contract, temporary, and internship placements.',
  },
]

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-royal-light to-page">
        <div className="mx-auto grid max-w-screen-xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-royal shadow-sm">
              Trusted Recruitment Partner
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
              Connecting Job Seekers with the Right Employers
            </h1>
            <p className="mt-5 max-w-lg text-base text-gray-500 sm:text-lg">
              We help individuals find suitable employment opportunities and assist employers in
              sourcing reliable, qualified candidates.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/job-seekers" variant="primary" icon={<ArrowRight size={16} />} iconPosition="right">
                Find a Job
              </Button>
              <Button to="/employers" variant="secondary">
                Hire Employees
              </Button>
            </div>
            <div className="mt-5">
              <WhatsAppButton message={WHATSAPP_MESSAGES.general} variant="pill" label="Quick Chat on WhatsApp" />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Card className="flex flex-col items-start gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-royal-light">
                <Users size={22} className="text-royal" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">I am looking for a job</h3>
                <p className="mt-1.5 text-sm text-gray-500">
                  Submit your details and CV so our team can match you with the right role.
                </p>
              </div>
              <Button to="/job-seekers" variant="primary" fullWidth icon={<ArrowRight size={16} />} iconPosition="right">
                Find a Job
              </Button>
            </Card>

            <Card className="flex flex-col items-start gap-4 p-6 sm:mt-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-light">
                <Building2 size={22} className="text-emerald-hover" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">I am looking for employees</h3>
                <p className="mt-1.5 text-sm text-gray-500">
                  Send us your staffing requirements and we&apos;ll source suitable candidates.
                </p>
              </div>
              <Button to="/employers" variant="whatsapp" fullWidth icon={<ArrowRight size={16} />} iconPosition="right">
                Hire Employees
              </Button>
            </Card>
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHeader
          eyebrow="How It Works"
          title="A Simple, Transparent Process"
          subtitle="Whether you're looking for work or looking to hire, our process is straightforward from start to finish."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <Card className="p-7">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
              <Users size={18} className="text-royal" /> For Job Seekers
            </h3>
            <ol className="mt-6 space-y-6">
              {[
                { title: 'Submit Your Details', text: 'Fill out our job seeker form and upload your CV.' },
                { title: 'We Review Your Profile', text: 'Our team assesses your skills, experience, and preferences.' },
                { title: 'We Match You to Roles', text: 'We connect you with employers looking for your profile.' },
                { title: 'We Contact You', text: 'When a suitable opportunity comes up, we reach out directly.' },
              ].map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-royal-light text-sm font-semibold text-royal">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{step.title}</p>
                    <p className="mt-0.5 text-sm text-gray-500">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Card>

          <Card className="p-7">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
              <Building2 size={18} className="text-emerald-hover" /> For Employers
            </h3>
            <ol className="mt-6 space-y-6">
              {[
                { title: 'Send Your Requirements', text: 'Tell us about the role and the candidate profile you need.' },
                { title: 'We Source Candidates', text: 'We search our network and screen suitable applicants.' },
                { title: 'We Shortlist for You', text: 'You receive a shortlist of qualified, vetted candidates.' },
                { title: 'You Hire with Confidence', text: 'Interview and onboard the candidate that fits your team.' },
              ].map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-light text-sm font-semibold text-emerald-hover">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{step.title}</p>
                    <p className="mt-0.5 text-sm text-gray-500">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="Recruitment You Can Trust"
            subtitle="We combine local market knowledge with a personal, professional approach to recruitment."
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <Card key={item.title} className="p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal-light">
                  <item.icon size={20} className="text-royal" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-1.5 text-sm text-gray-500">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHeader
          eyebrow="Industries We Serve"
          title="Recruiting Across Multiple Sectors"
          subtitle="From skilled trades to office professionals, we place candidates across a wide range of industries."
        />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {INDUSTRIES.map((industry) => (
            <div
              key={industry.label}
              className="card flex flex-col items-center gap-3 p-6 text-center transition-shadow hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-light">
                <industry.icon size={20} className="text-emerald-hover" />
              </div>
              <p className="text-sm font-medium text-gray-700">{industry.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-screen-lg px-4 sm:px-6">
          <SectionHeader eyebrow="FAQ" title="Common Questions" />
          <Card className="mt-10 px-6">
            <FAQAccordion items={FAQ_PREVIEW} />
          </Card>
          <div className="mt-8 text-center">
            <Link to="/faq" className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal hover:text-royal-hover">
              View all FAQs <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-royal">
        <div className="mx-auto flex max-w-screen-xl flex-col items-center gap-6 px-4 py-14 text-center sm:px-6 sm:py-16 lg:flex-row lg:justify-between lg:text-left">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Ready to get started?</h2>
            <p className="mt-2 max-w-xl text-royal-light/90 text-white/80">
              Reach out today and let&apos;s help you find the right job, or the right employee.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button to="/contact" variant="secondary" icon={<MessageCircle size={16} />}>
              Contact Us
            </Button>
            <WhatsAppButton message={WHATSAPP_MESSAGES.general} />
          </div>
        </div>
      </section>
    </div>
  )
}
