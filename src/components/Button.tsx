import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import LoadingSpinner from './LoadingSpinner'

type Variant = 'primary' | 'secondary' | 'whatsapp'

interface BaseProps {
  variant?: Variant
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  loading?: boolean
  fullWidth?: boolean
  className?: string
  children: ReactNode
}

interface ButtonAsButton
  extends BaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  to?: undefined
  href?: undefined
}

interface ButtonAsLink extends BaseProps {
  to: string
  href?: undefined
}

interface ButtonAsAnchor extends BaseProps {
  href: string
  to?: undefined
  target?: string
  rel?: string
}

type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor

const VARIANT_CLASS: Record<Variant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  whatsapp: 'btn-whatsapp',
}

export default function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    icon,
    iconPosition = 'left',
    loading = false,
    fullWidth = false,
    className = '',
    children,
  } = props

  const classes = `${VARIANT_CLASS[variant]} ${fullWidth ? 'w-full' : ''} ${className}`.trim()

  const content = (
    <>
      {loading ? (
        <LoadingSpinner size={16} />
      ) : (
        icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>
      )}
      <span>{children}</span>
      {!loading && icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
    </>
  )

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes}>
        {content}
      </Link>
    )
  }

  if ('href' in props && props.href) {
    const { href, target, rel } = props as ButtonAsAnchor
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        {content}
      </a>
    )
  }

  const {
    variant: _variant,
    icon: _icon,
    iconPosition: _iconPosition,
    loading: _loading,
    fullWidth: _fullWidth,
    children: _children,
    className: _className,
    disabled,
    type,
    ...domProps
  } = props as ButtonAsButton

  return (
    <button
      {...domProps}
      disabled={disabled || loading}
      className={classes}
      type={type ?? 'button'}
    >
      {content}
    </button>
  )
}
