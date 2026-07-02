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
import InnerPageHero, { PageAccent } from '../components/InnerPageHero'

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
    <div className="overflow-hidden bg-slate-950">
      <InnerPageHero
        eyebrow="About Us"
        title="A Recruitment Partner You Can Rely On"
        subtitle="We are a recruitment agency dedicated to connecting job seekers with the right employers, and helping businesses find reliable, qualified employees."
        accent="gold"
      />

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#101827_0%,#152033_100%)] py-14 sm:py-20">
        <PageAccent variant="network" position="left" />
        <div className="relative mx-auto max-w-screen-xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeader eyebrow="Company Profile" title="Who We Are" align="left" className="[&_h2]:text-white [&_span]:bg-white/10 [&_span]:text-blue-100" />
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              ProLink Recruitment is a professional recruitment agency that works with both job
              seekers and employers. We understand that finding the right job — or the right
              employee — takes more than matching a CV to a job title. It takes understanding
              people, industries, and what makes a placement actually work.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Our team works closely with candidates to understand their skills and career goals,
              and with employers to understand their staffing needs and company culture, so that
              every introduction we make is a suitable one.
            </p>
          </div>
          <Card className="border-white/10 bg-white/[0.08] p-8 shadow-2xl shadow-black/20 backdrop-blur-none sm:backdrop-blur-xl">
            <h3 className="text-base font-semibold text-white">What We Do</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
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
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#152033_0%,#172033_100%)] py-14 sm:py-20">
        <PageAccent variant="badge" position="right" />
        <div className="relative mx-auto max-w-screen-xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-3">
            <Card className="border-white/10 bg-white/[0.08] p-7 shadow-xl shadow-black/10 backdrop-blur-none sm:backdrop-blur">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-royal/15">
                <Target size={20} className="text-blue-200" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">Our Mission</h3>
              <p className="mt-2 text-sm text-slate-300">
                To connect job seekers with meaningful employment and help employers build
                reliable teams through a trustworthy recruitment process.
              </p>
            </Card>
            <Card className="border-white/10 bg-white/[0.08] p-7 shadow-xl shadow-black/10 backdrop-blur-none sm:backdrop-blur">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald/15">
                <Eye size={20} className="text-emerald-200" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">Our Vision</h3>
              <p className="mt-2 text-sm text-slate-300">
                To be the most trusted recruitment partner for job seekers and employers across
                the industries we serve.
              </p>
            </Card>
            <Card className="border-white/10 bg-white/[0.08] p-7 shadow-xl shadow-black/10 backdrop-blur-none sm:backdrop-blur">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-royal/15">
                <Compass size={20} className="text-blue-200" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">Our Approach</h3>
              <p className="mt-2 text-sm text-slate-300">
                We take time to understand people and businesses, so every match we make is
                built to last.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#172033_0%,#132038_100%)] py-14 sm:py-20">
        <div className="relative mx-auto max-w-screen-xl px-4 sm:px-6">
        <SectionHeader eyebrow="Our Values" title="What Guides Our Work" className="[&_h2]:text-white [&_span]:bg-white/10 [&_span]:text-emerald-100" />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value) => (
            <Card key={value.title} className="border-white/10 bg-white/[0.08] p-6 text-center shadow-xl shadow-black/10 backdrop-blur-none sm:backdrop-blur">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-royal/15">
                <value.icon size={20} className="text-blue-200" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-white">{value.title}</h3>
              <p className="mt-1.5 text-sm text-slate-300">{value.text}</p>
            </Card>
          ))}
        </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#132038_0%,#0f172a_100%)] py-14 sm:py-20">
        <PageAccent variant="network" position="right" />
        <div className="relative mx-auto max-w-screen-xl px-4 sm:px-6">
          <SectionHeader eyebrow="Recruitment Process" title="How We Work" className="[&_h2]:text-white [&_span]:bg-white/10 [&_span]:text-blue-100" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, index) => (
              <div key={step.title} className="relative">
                <Card className="h-full border-white/10 bg-white/[0.08] p-6 shadow-xl shadow-black/10 backdrop-blur-none sm:backdrop-blur">
                  <span className="text-xs font-semibold uppercase tracking-wide text-blue-200">
                    Step {index + 1}
                  </span>
                  <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald/15">
                    <step.icon size={20} className="text-emerald-200" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-white">{step.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-300">{step.text}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#0f172a_0%,#020617_100%)] py-14 sm:py-20">
        <PageAccent variant="badge" position="center" />
        <div className="relative mx-auto max-w-screen-xl px-4 sm:px-6">
        <Card className="grid gap-8 border-white/10 bg-white/[0.08] p-8 shadow-2xl shadow-black/20 backdrop-blur-none sm:backdrop-blur-xl lg:grid-cols-2 lg:items-center lg:p-12">
          <div>
            <SectionHeader eyebrow="Why Clients Trust Us" title="Built on Relationships, Not Just Placements" align="left" className="[&_h2]:text-white [&_span]:bg-white/10 [&_span]:text-blue-100" />
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              We believe recruitment is about more than filling a position or finding a job — it
              is about building relationships that last. Job seekers trust us to represent them
              honestly, and employers trust us to bring them candidates who genuinely fit their
              needs.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-white/10 bg-royal/15 p-5 text-center">
              <p className="text-2xl font-bold text-blue-200">100%</p>
              <p className="mt-1 text-xs font-medium text-slate-300">Confidential Process</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-emerald/15 p-5 text-center">
              <p className="text-2xl font-bold text-emerald-200">Free</p>
              <p className="mt-1 text-xs font-medium text-slate-300">For Job Seekers</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-emerald/15 p-5 text-center">
              <p className="text-2xl font-bold text-emerald-200">Multi</p>
              <p className="mt-1 text-xs font-medium text-slate-300">Industry Reach</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-royal/15 p-5 text-center">
              <p className="text-2xl font-bold text-blue-200">Direct</p>
              <p className="mt-1 text-xs font-medium text-slate-300">Personal Support</p>
            </div>
          </div>
        </Card>
        </div>
      </section>
    </div>
  )
}
