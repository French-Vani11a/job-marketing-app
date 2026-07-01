interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <div className={`max-w-2xl ${alignment} ${className}`.trim()}>
      {eyebrow && (
        <span className="mb-3 inline-block rounded-full bg-royal-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-royal">
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">{title}</h2>
      {subtitle && <p className="mt-3 text-base text-gray-500">{subtitle}</p>}
    </div>
  )
}
