import {
  ClipboardList,
  Compass,
  Eye,
  Heart,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
  Users2,
} from 'lucide-react'
import Card from '../components/Card'
import SectionHeader from '../components/SectionHeader'

const VALUES = [
  { icon: ShieldCheck, title: 'Integrity', text: 'We are honest and transparent with every job seeker and employer we work with.' },
  { icon: Sparkles, title: 'Professionalism', text: 'We handle every enquiry and placement with care, respect, and diligence.' },
  { icon: Users2, title: 'People First', text: 'We treat candidates and clients as people, not just names on a spreadsheet.' },
  { icon: Target, title: 'Reliability', text: 'We follow through on commitments and keep both sides informed at every step.' },
]

const PROCESS_STEPS = [
  { icon: ClipboardList, title: 'Understand the Need', text: 'We gather details from job seekers or employers to understand exactly what is needed.' },
  { icon: Search, title: 'Search & Screen', text: 'We search our network and screen candidates or opportunities for the best fit.' },
  { icon: UserCheck, title: 'Match & Shortlist', text: 'We match qualified candidates to suitable vacancies and prepare a shortlist.' },
  { icon: Heart, title: 'Support to Placement', text: 'We stay involved and support both sides through to a successful placement.' },
]

export default function About() {
  return (
    <div>
      <section className="bg-royal-light">
        <div className="mx-auto max-w-screen-xl px-4 py-16 text-center sm:px-6 sm:py-20">
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-royal shadow-sm">
            About Us
          </span>
          <h1 className="mx-auto mt-5 max-w-2xl text-3xl font-bold text-gray-900 sm:text-4xl">
            A Recruitment Partner You Can Rely On
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-500">
            We are a recruitment agency dedicated to connecting job seekers with the right
            employers, and helping businesses find reliable, qualified employees.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeader eyebrow="Company Profile" title="Who We Are" align="left" />
            <p className="mt-4 text-sm leading-relaxed text-gray-500">
              ProLink Recruitment is a professional recruitment agency that works with both job
              seekers and employers. We understand that finding the right job — or the right
              employee — takes more than matching a CV to a job title. It takes understanding
              people, industries, and what makes a placement actually work.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-gray-500">
              Our team works closely with candidates to understand their skills and career goals,
              and with employers to understand their staffing needs and company culture, so that
              every introduction we make is a suitable one.
            </p>
          </div>
          <Card className="p-8">
            <h3 className="text-base font-semibold text-gray-900">What We Do</h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-500">
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-royal" />
                Help job seekers find suitable employment opportunities.
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                Assist employers in sourcing reliable, qualified candidates.
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-royal" />
                Screen and shortlist candidates to save employers time.
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                Support both parties through to a successful placement.
              </li>
            </ul>
          </Card>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-3">
            <Card className="p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal-light">
                <Target size={20} className="text-royal" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-gray-900">Our Mission</h3>
              <p className="mt-2 text-sm text-gray-500">
                To connect job seekers with meaningful employment and help employers build
                reliable teams through a trustworthy recruitment process.
              </p>
            </Card>
            <Card className="p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-light">
                <Eye size={20} className="text-emerald-hover" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-gray-900">Our Vision</h3>
              <p className="mt-2 text-sm text-gray-500">
                To be the most trusted recruitment partner for job seekers and employers across
                the industries we serve.
              </p>
            </Card>
            <Card className="p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal-light">
                <Compass size={20} className="text-royal" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-gray-900">Our Approach</h3>
              <p className="mt-2 text-sm text-gray-500">
                We take time to understand people and businesses, so every match we make is
                built to last.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHeader eyebrow="Our Values" title="What Guides Our Work" />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value) => (
            <Card key={value.title} className="p-6 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-royal-light">
                <value.icon size={20} className="text-royal" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-gray-900">{value.title}</h3>
              <p className="mt-1.5 text-sm text-gray-500">{value.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6">
          <SectionHeader eyebrow="Recruitment Process" title="How We Work" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, index) => (
              <div key={step.title} className="relative">
                <Card className="h-full p-6">
                  <span className="text-xs font-semibold uppercase tracking-wide text-royal">
                    Step {index + 1}
                  </span>
                  <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-light">
                    <step.icon size={20} className="text-emerald-hover" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-gray-900">{step.title}</h3>
                  <p className="mt-1.5 text-sm text-gray-500">{step.text}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <Card className="grid gap-8 p-8 lg:grid-cols-2 lg:items-center lg:p-12">
          <div>
            <SectionHeader eyebrow="Why Clients Trust Us" title="Built on Relationships, Not Just Placements" align="left" />
            <p className="mt-4 text-sm leading-relaxed text-gray-500">
              We believe recruitment is about more than filling a position or finding a job — it
              is about building relationships that last. Job seekers trust us to represent them
              honestly, and employers trust us to bring them candidates who genuinely fit their
              needs.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-royal-light p-5 text-center">
              <p className="text-2xl font-bold text-royal">100%</p>
              <p className="mt-1 text-xs font-medium text-gray-600">Confidential Process</p>
            </div>
            <div className="rounded-xl bg-emerald-light p-5 text-center">
              <p className="text-2xl font-bold text-emerald-hover">Free</p>
              <p className="mt-1 text-xs font-medium text-gray-600">For Job Seekers</p>
            </div>
            <div className="rounded-xl bg-emerald-light p-5 text-center">
              <p className="text-2xl font-bold text-emerald-hover">Multi</p>
              <p className="mt-1 text-xs font-medium text-gray-600">Industry Reach</p>
            </div>
            <div className="rounded-xl bg-royal-light p-5 text-center">
              <p className="text-2xl font-bold text-royal">Direct</p>
              <p className="mt-1 text-xs font-medium text-gray-600">Personal Support</p>
            </div>
          </div>
        </Card>
      </section>
    </div>
  )
}
