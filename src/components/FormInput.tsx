import type { InputHTMLAttributes } from 'react'

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  name: string
  error?: string
  helpText?: string
}

export default function FormInput({
  label,
  name,
  error,
  helpText,
  required,
  className = '',
  ...rest
}: FormInputProps) {
  return (
    <div>
      <label htmlFor={name} className="label">
        {label}
        {required && <span className="ml-0.5 text-danger">*</span>}
      </label>
      <input
        id={name}
        name={name}
        required={required}
        className={`input ${error ? 'input-error' : ''} ${className}`.trim()}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...rest}
      />
      {helpText && !error && <p className="mt-1 text-xs text-gray-400">{helpText}</p>}
      {error && (
        <p id={`${name}-error`} className="mt-1 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
