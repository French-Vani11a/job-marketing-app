import type { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  padding?: 'sm' | 'md' | 'lg'
}

const PADDING_CLASS: Record<NonNullable<CardProps['padding']>, string> = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

export default function Card({ children, padding = 'md', className = '', ...rest }: CardProps) {
  return (
    <div className={`card ${PADDING_CLASS[padding]} ${className}`.trim()} {...rest}>
      {children}
    </div>
  )
}
