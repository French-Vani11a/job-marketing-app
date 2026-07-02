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
  Sparkles,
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

function ProcessGraphic() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute -left-20 bottom-4 h-72 w-72 opacity-45 sm:left-10 sm:h-80 sm:w-80"
      viewBox="0 0 320 260"
    >
      <defs>
        <linearGradient id="process-flow-gradient" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#34d399" />
        </linearGradient>
      </defs>
      <path
        d="M43 183c36-68 79-106 130-113 42-6 78 10 107 49"
        fill="none"
        stroke="url(#process-flow-gradient)"
        strokeLinecap="round"
        strokeWidth="10"
        opacity="0.45"
      />
      {[62, 154, 246].map((cx, index) => (
        <g key={cx} transform={`translate(${cx} ${index === 1 ? 83 : 176})`}>
          <rect x="-31" y="-28" width="62" height="56" rx="18" fill="rgba(255,255,255,0.10)" />
          <circle cx="0" cy="-4" r="10" fill={index === 2 ? '#34d399' : '#60a5fa'} />
          <path d="M-13 15h26" stroke="#ffffff" strokeLinecap="round" strokeWidth="5" opacity="0.35" />
        </g>
      ))}
      <circle cx="252" cy="54" r="7" fill="#34d399" opacity="0.7" />
      <circle cx="102" cy="54" r="5" fill="#60a5fa" opacity="0.7" />
    </svg>
  )
}

function TrustGraphic() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute -right-24 top-0 h-80 w-80 opacity-40 sm:right-8"
      viewBox="0 0 320 320"
    >
      <defs>
        <linearGradient id="trust-badge-gradient" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <path d="M160 28 258 70v74c0 70-40 116-98 148C102 260 62 214 62 144V70l98-42Z" fill="url(#trust-badge-gradient)" opacity="0.12" />
      <path d="m118 160 30 30 64-75" fill="none" stroke="url(#trust-badge-gradient)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="14" opacity="0.55" />
      <circle cx="82" cy="232" r="18" fill="#ffffff" opacity="0.08" />
      <circle cx="255" cy="98" r="12" fill="#ffffff" opacity="0.12" />
      <path d="M75 108h54M196 230h48" stroke="#ffffff" strokeLinecap="round" strokeWidth="7" opacity="0.16" />
    </svg>
  )
}

function IndustriesGraphic() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute -left-24 top-14 h-80 w-80 opacity-40 sm:left-6"
      viewBox="0 0 320 320"
    >
      <defs>
        <linearGradient id="industry-grid-gradient" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#60a5fa" />
        </linearGradient>
      </defs>
      {[76, 146, 216].map((x) =>
        [78, 148, 218].map((y) => (
          <rect
            key={`${x}-${y}`}
            x={x - 22}
            y={y - 22}
            width="44"
            height="44"
            rx="14"
            fill="rgba(255,255,255,0.09)"
            stroke="rgba(255,255,255,0.10)"
          />
        )),
      )}
      <path d="M76 78h140v140H76z" fill="none" stroke="url(#industry-grid-gradient)" strokeWidth="6" opacity="0.36" />
      <path d="M76 148h140M146 78v140" stroke="url(#industry-grid-gradient)" strokeLinecap="round" strokeWidth="6" opacity="0.42" />
      <circle cx="216" cy="78" r="10" fill="#10b981" opacity="0.9" />
      <circle cx="76" cy="218" r="10" fill="#60a5fa" opacity="0.9" />
    </svg>
  )
}

function FAQGraphic() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 opacity-40 sm:right-12"
      viewBox="0 0 320 260"
    >
      <defs>
        <linearGradient id="faq-bubble-gradient" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>
      <path d="M66 72h142a34 34 0 0 1 34 34v18a34 34 0 0 1-34 34h-52l-45 38 10-38H66a34 34 0 0 1-34-34v-18a34 34 0 0 1 34-34Z" fill="rgba(255,255,255,0.10)" />
      <path d="M118 44h94a28 28 0 0 1 28 28v4" fill="none" stroke="url(#faq-bubble-gradient)" strokeLinecap="round" strokeWidth="8" opacity="0.45" />
      <path d="M77 108h86M77 132h122" stroke="#ffffff" strokeLinecap="round" strokeWidth="7" opacity="0.20" />
      <circle cx="242" cy="176" r="20" fill="url(#faq-bubble-gradient)" opacity="0.35" />
      <path d="M238 176h8M242 172v8" stroke="#ffffff" strokeLinecap="round" strokeWidth="5" opacity="0.65" />
    </svg>
  )
}

function CTAGraphic() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 opacity-35"
      viewBox="0 0 420 420"
    >
      <defs>
        <linearGradient id="cta-orbit-gradient" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="50%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <circle cx="210" cy="210" r="122" fill="none" stroke="url(#cta-orbit-gradient)" strokeWidth="10" opacity="0.30" />
      <circle cx="210" cy="210" r="72" fill="rgba(255,255,255,0.07)" />
      <path d="M138 210h144M210 138v144" stroke="#ffffff" strokeLinecap="round" strokeWidth="7" opacity="0.12" />
      <circle cx="103" cy="154" r="13" fill="#60a5fa" opacity="0.8" />
      <circle cx="315" cy="238" r="15" fill="#10b981" opacity="0.8" />
      <circle cx="230" cy="86" r="9" fill="#f59e0b" opacity="0.8" />
    </svg>
  )
}

export default function Home() {
  return (
    <div className="overflow-hidden">
      <section className="relative overflow-hidden bg-slate-950">
        <img
          src="/images/home-recruitment-bg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(2,6,23,0.94)_0%,rgba(15,23,42,0.88)_43%,rgba(15,23,42,0.58)_68%,rgba(2,6,23,0.24)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" />
        <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-royal/35 blur-2xl sm:blur-3xl" />
        <div className="absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-emerald/30 blur-2xl sm:blur-3xl" />
        <div className="relative mx-auto grid max-w-screen-xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-blue-100 shadow-sm backdrop-blur">
              <Sparkles size={13} />
              Trusted Recruitment Partner
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Connecting Job Seekers with the Right Employers
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-300 sm:text-lg">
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
              <WhatsAppButton message={WHATSAPP_MESSAGES.general} variant="pill" label="Quick Chat on WhatsApp" className="border border-emerald/20 bg-emerald/15 text-emerald-100 hover:bg-emerald" />
            </div>
          </div>

          <div className="relative grid gap-5 sm:grid-cols-2">
            <Card className="relative z-10 flex h-full flex-col items-start gap-4 border-white/15 bg-white/10 p-6 shadow-2xl shadow-black/25 backdrop-blur-none sm:backdrop-blur-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal text-white shadow-lg shadow-royal/25">
                <Users size={22} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">I am looking for a job</h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  Submit your details so our team can match you with the right role.
                </p>
              </div>
              <Button to="/job-seekers" variant="primary" fullWidth icon={<ArrowRight size={16} />} iconPosition="right" className="mt-auto">
                Find a Job
              </Button>
            </Card>

            <Card className="relative z-10 flex h-full flex-col items-start gap-4 border-white/15 bg-white/10 p-6 shadow-2xl shadow-black/25 backdrop-blur-none sm:backdrop-blur-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald text-white shadow-lg shadow-emerald/25">
                <Building2 size={22} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">I am looking for employees</h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  Send us your staffing requirements and we&apos;ll source suitable candidates.
                </p>
              </div>
              <Button to="/employers" variant="whatsapp" fullWidth icon={<ArrowRight size={16} />} iconPosition="right" className="mt-auto">
                Hire Employees
              </Button>
            </Card>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#020617_0%,#0f172a_42%,#101827_100%)] py-14 sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(37,99,235,0.25),transparent_28rem),radial-gradient(circle_at_85%_85%,rgba(16,185,129,0.18),transparent_24rem)]" />
        <ProcessGraphic />
        <div className="relative mx-auto max-w-screen-xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="How It Works"
            title="A Simple, Transparent Process"
            subtitle="Whether you're looking for work or looking to hire, our process is straightforward from start to finish."
            className="[&_h2]:text-white [&_p]:text-slate-300 [&_span]:bg-white/10 [&_span]:text-blue-100"
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <Card className="border-white/10 bg-white/[0.07] p-7 shadow-2xl shadow-black/20 backdrop-blur-none sm:backdrop-blur-xl">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                <Users size={18} className="text-blue-300" /> For Job Seekers
              </h3>
              <ol className="mt-6 space-y-6">
                {[
                  { title: 'Submit Your Details', text: 'Fill out our job seeker form, then send your CV via WhatsApp.' },
                  { title: 'We Review Your Profile', text: 'Our team assesses your skills, experience, and preferences.' },
                  { title: 'We Match You to Roles', text: 'We connect you with employers looking for your profile.' },
                  { title: 'We Contact You', text: 'When a suitable opportunity comes up, we reach out directly.' },
                ].map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-royal text-sm font-semibold text-white shadow-lg shadow-royal/25">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{step.title}</p>
                      <p className="mt-0.5 text-sm text-slate-300">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Card>

            <Card className="border-white/10 bg-white/[0.07] p-7 shadow-2xl shadow-black/20 backdrop-blur-none sm:backdrop-blur-xl">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                <Building2 size={18} className="text-emerald-300" /> For Employers
              </h3>
              <ol className="mt-6 space-y-6">
                {[
                  { title: 'Send Your Requirements', text: 'Tell us about the role and the candidate profile you need.' },
                  { title: 'We Source Candidates', text: 'We search our network and screen suitable applicants.' },
                  { title: 'We Shortlist for You', text: 'You receive a shortlist of qualified, vetted candidates.' },
                  { title: 'You Hire with Confidence', text: 'Interview and onboard the candidate that fits your team.' },
                ].map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald text-sm font-semibold text-white shadow-lg shadow-emerald/25">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{step.title}</p>
                      <p className="mt-0.5 text-sm text-slate-300">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Card>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#101827_0%,#152033_55%,#172033_100%)] py-14 sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(37,99,235,0.22),transparent_28rem),radial-gradient(circle_at_90%_0%,rgba(16,185,129,0.20),transparent_24rem)]" />
        <div className="absolute inset-x-0 -top-16 h-32 bg-gradient-to-b from-[#101827] via-[#121d2f] to-transparent" />
        <TrustGraphic />
        <div className="relative mx-auto max-w-screen-xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="Recruitment You Can Trust"
            subtitle="We combine local market knowledge with a personal, professional approach to recruitment."
            className="[&_h2]:text-white [&_p]:text-slate-300 [&_span]:bg-white/10 [&_span]:text-blue-100"
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <Card key={item.title} className="group border-white/10 bg-white/[0.08] p-6 shadow-xl shadow-black/10 backdrop-blur-none transition-all duration-300 hover:-translate-y-1 hover:border-royal/30 hover:bg-white/[0.13] hover:shadow-2xl hover:shadow-royal/10 sm:backdrop-blur">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-royal/15 transition-colors group-hover:bg-royal">
                  <item.icon size={20} className="text-blue-200 transition-colors group-hover:text-white" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm text-slate-300">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#172033_0%,#132038_52%,#0f172a_100%)] py-14 sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_30%,rgba(16,185,129,0.22),transparent_26rem),radial-gradient(circle_at_100%_20%,rgba(37,99,235,0.22),transparent_28rem)]" />
        <IndustriesGraphic />
        <div className="relative mx-auto max-w-screen-xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Industries We Serve"
            title="Recruiting Across Multiple Sectors"
            subtitle="From skilled trades to office professionals, we place candidates across a wide range of industries."
            className="[&_h2]:text-white [&_p]:text-slate-300 [&_span]:bg-white/10 [&_span]:text-emerald-100"
          />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {INDUSTRIES.map((industry) => (
              <div
                key={industry.label}
                className="card group flex flex-col items-center gap-3 border-white/10 bg-white/[0.08] p-6 text-center shadow-xl shadow-black/10 backdrop-blur-none transition-all duration-300 hover:-translate-y-1 hover:border-emerald/30 hover:bg-white/[0.13] hover:shadow-2xl hover:shadow-emerald/10 sm:backdrop-blur"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-light transition-colors group-hover:bg-emerald">
                  <industry.icon size={20} className="text-emerald-hover group-hover:text-white" />
                </div>
                <p className="text-sm font-medium text-slate-100">{industry.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#0f172a_0%,#101827_100%)] py-14 sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.20),transparent_30rem),radial-gradient(circle_at_20%_95%,rgba(16,185,129,0.16),transparent_22rem)]" />
        <div className="absolute inset-x-0 -top-14 h-28 bg-gradient-to-b from-[#0f172a] via-[#101827] to-transparent" />
        <FAQGraphic />
        <div className="relative mx-auto max-w-screen-lg px-4 sm:px-6">
          <SectionHeader
            eyebrow="FAQ"
            title="Common Questions"
            className="[&_h2]:text-white [&_span]:bg-white/10 [&_span]:text-blue-100"
          />
          <Card className="mt-10 border-white/10 bg-white/[0.08] px-6 shadow-2xl shadow-black/20 backdrop-blur-none sm:backdrop-blur-xl">
            <FAQAccordion items={FAQ_PREVIEW} />
          </Card>
          <div className="mt-8 text-center">
            <Link to="/faq" className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-200 hover:text-white">
              View all FAQs <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#101827_0%,#020617_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.35),transparent_26rem),radial-gradient(circle_at_80%_50%,rgba(16,185,129,0.28),transparent_22rem)]" />
        <CTAGraphic />
        <div className="relative mx-auto flex max-w-screen-xl flex-col items-center gap-6 px-4 py-14 text-center sm:px-6 sm:py-16 lg:flex-row lg:justify-between lg:text-left">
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
