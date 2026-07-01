import type { SelectHTMLAttributes } from 'react'
import { ChevronDown } from 'lucide-react'

interface FormSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  name: string
  error?: string
  options: { value: string; label: string }[]
  placeholder?: string
}

export default function FormSelect({
  label,
  name,
  error,
  options,
  placeholder = 'Select an option',
  required,
  className = '',
  ...rest
}: FormSelectProps) {
  return (
    <div>
      <label htmlFor={name} className="label">
        {label}
        {required && <span className="ml-0.5 text-danger">*</span>}
      </label>
      <div className="relative">
        <select
          id={name}
          name={name}
          required={required}
          className={`input appearance-none pr-9 ${error ? 'input-error' : ''} ${className}`.trim()}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          {...rest}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-1 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
