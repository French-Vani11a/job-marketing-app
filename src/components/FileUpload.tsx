import { useRef, useState } from 'react'
import type { DragEvent } from 'react'
import { File as FileIcon, Upload, X } from 'lucide-react'

interface FileUploadProps {
  label: string
  name: string
  value: File | null
  onChange: (file: File | null) => void
  error?: string
  required?: boolean
  accept?: string
  helpText?: string
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function FileUpload({
  label,
  name,
  value,
  onChange,
  error,
  required,
  accept = '.pdf,.doc,.docx',
  helpText = 'PDF, DOC, or DOCX — max 5MB',
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setIsDragging(false)
    const file = event.dataTransfer.files?.[0]
    if (file) onChange(file)
  }

  return (
    <div>
      <label htmlFor={name} className="label">
        {label}
        {required && <span className="ml-0.5 text-danger">*</span>}
      </label>

      {value ? (
        <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <FileIcon size={18} className="shrink-0 text-royal" />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-gray-800">{value.name}</p>
              <p className="text-xs text-gray-400">{formatBytes(value.size)}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              onChange(null)
              if (inputRef.current) inputRef.current.value = ''
            }}
            className="shrink-0 rounded-full p-1.5 text-gray-400 hover:bg-gray-200 hover:text-gray-600"
            aria-label="Remove file"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <div
          onDragOver={(event) => {
            event.preventDefault()
            setIsDragging(true)
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-4 py-8 text-center transition-colors ${
            isDragging ? 'border-royal bg-royal-light' : 'border-gray-200 hover:border-royal/50 hover:bg-royal-light/40'
          } ${error ? 'border-danger' : ''}`}
        >
          <Upload size={20} className="text-gray-400" />
          <p className="text-sm text-gray-600">
            <span className="font-semibold text-royal">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-gray-400">{helpText}</p>
        </div>
      )}

      <input
        ref={inputRef}
        id={name}
        name={name}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(event) => onChange(event.target.files?.[0] ?? null)}
      />

      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  )
}
