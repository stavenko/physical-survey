import { cn } from '@/lib/utils'

interface RadioOption {
  value: string
  label: string
  description?: string
}

interface RadioGroupProps {
  options: readonly RadioOption[]
  value?: string
  onChange: (value: string) => void
  error?: string
  name: string
}

export function RadioGroup({ options, value, onChange, error, name }: RadioGroupProps) {
  return (
    <div className="space-y-3">
      {options.map((option) => (
        <label
          key={option.value}
          className={cn(
            'flex items-start gap-3 p-4 rounded-lg border cursor-pointer transition-all',
            value === option.value
              ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-500'
              : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
          )}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            className="mt-1 w-4 h-4 text-primary-500 border-gray-300 focus:ring-primary-500"
          />
          <div>
            <span className="block font-medium text-gray-900">{option.label}</span>
            {option.description && (
              <span className="block text-sm text-gray-500 mt-0.5">{option.description}</span>
            )}
          </div>
        </label>
      ))}
      {error && (
        <p className="text-sm text-error">{error}</p>
      )}
    </div>
  )
}
