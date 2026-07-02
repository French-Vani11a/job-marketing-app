import type { ReactNode } from 'react'
import { Sparkles } from 'lucide-react'

type Accent = 'blue' | 'emerald' | 'gold'

interface InnerPageHeroProps {
  eyebrow: string
  title: string
  subtitle: string
  accent?: Accent
  children?: ReactNode
}

const ACCENT_CLASS: Record<Accent, string> = {
  blue: 'from-royal/35 via-blue-400/15 to-emerald/25',
  emerald: 'from-emerald/35 via-teal-400/15 to-royal/25',
  gold: 'from-warning/30 via-royal/20 to-emerald/20',
}

export function PageAccent({
  variant = 'network',
  position = 'right',
}: {
  variant?: 'network' | 'badge' | 'bubbles'
  position?: 'left' | 'right' | 'center'
}) {
  const positionClass =
    position === 'left'
      ? '-left-24 top-12 sm:left-8'
      : position === 'center'
        ? 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2'
        : '-right-24 top-12 sm:right-8'

  if (variant === 'badge') {
    return (
      <svg aria-hidden="true" className={`pointer-events-none absolute h-80 w-80 opacity-35 ${positionClass}`} viewBox="0 0 320 320">
        <defs>
          <linearGradient id="inner-badge-gradient" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        <path d="M160 28 258 70v74c0 70-40 116-98 148C102 260 62 214 62 144V70l98-42Z" fill="url(#inner-badge-gradient)" opacity="0.14" />
        <path d="m118 160 30 30 64-75" fill="none" stroke="url(#inner-badge-gradient)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="14" opacity="0.55" />
        <circle cx="82" cy="232" r="18" fill="#ffffff" opacity="0.08" />
        <circle cx="255" cy="98" r="12" fill="#ffffff" opacity="0.12" />
      </svg>
    )
  }

  if (variant === 'bubbles') {
    return (
      <svg aria-hidden="true" className={`pointer-events-none absolute h-80 w-80 opacity-35 ${positionClass}`} viewBox="0 0 320 260">
        <defs>
          <linearGradient id="inner-bubbles-gradient" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <path d="M66 72h142a34 34 0 0 1 34 34v18a34 34 0 0 1-34 34h-52l-45 38 10-38H66a34 34 0 0 1-34-34v-18a34 34 0 0 1 34-34Z" fill="rgba(255,255,255,0.10)" />
        <path d="M118 44h94a28 28 0 0 1 28 28v4" fill="none" stroke="url(#inner-bubbles-gradient)" strokeLinecap="round" strokeWidth="8" opacity="0.48" />
        <path d="M77 108h86M77 132h122" stroke="#ffffff" strokeLinecap="round" strokeWidth="7" opacity="0.20" />
        <circle cx="242" cy="176" r="20" fill="url(#inner-bubbles-gradient)" opacity="0.35" />
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute h-80 w-80 opacity-35 ${positionClass}`} viewBox="0 0 320 260">
      <defs>
        <linearGradient id="inner-network-gradient" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>
      <path d="M43 183c36-68 79-106 130-113 42-6 78 10 107 49" fill="none" stroke="url(#inner-network-gradient)" strokeLinecap="round" strokeWidth="10" opacity="0.45" />
      {[62, 154, 246].map((cx, index) => (
        <g key={cx} transform={`translate(${cx} ${index === 1 ? 83 : 176})`}>
          <rect x="-31" y="-28" width="62" height="56" rx="18" fill="rgba(255,255,255,0.10)" />
          <circle cx="0" cy="-4" r="10" fill={index === 2 ? '#34d399' : '#60a5fa'} />
          <path d="M-13 15h26" stroke="#ffffff" strokeLinecap="round" strokeWidth="5" opacity="0.35" />
        </g>
      ))}
    </svg>
  )
}

export default function InnerPageHero({
  eyebrow,
  title,
  subtitle,
  accent = 'blue',
  children,
}: InnerPageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#020617_0%,#0f172a_62%,#101827_100%)]">
      <div className={`absolute inset-0 bg-gradient-to-br ${ACCENT_CLASS[accent]} opacity-80`} />
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-royal/30 blur-2xl sm:blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-emerald/25 blur-2xl sm:blur-3xl" />
      <PageAccent variant={accent === 'gold' ? 'badge' : 'network'} position="right" />
      <div className="relative mx-auto max-w-screen-xl px-4 py-16 text-center sm:px-6 sm:py-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-blue-100 shadow-sm backdrop-blur">
          <Sparkles size={13} />
          {eyebrow}
        </span>
        <h1 className="mx-auto mt-5 max-w-3xl text-3xl font-bold text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300">
          {subtitle}
        </p>
        {children && <div className="mt-6 flex justify-center">{children}</div>}
      </div>
    </section>
  )
}
