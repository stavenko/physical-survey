import { cn } from '@/lib/utils'

interface BooleanChoiceProps {
  value?: boolean
  onChange: (value: boolean) => void
  yesLabel?: string
  noLabel?: string
  error?: string
}

export function BooleanChoice({
  value,
  onChange,
  yesLabel = 'Да',
  noLabel = 'Нет',
  error,
}: BooleanChoiceProps) {
  return (
    <div>
      <div className="flex gap-4">
        <button
          type="button"
          onClick={() => onChange(true)}
          className={cn(
            'flex-1 py-4 px-6 rounded-lg border-2 font-medium transition-all',
            value === true
              ? 'border-primary-500 bg-primary-50 text-primary-600'
              : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
          )}
        >
          {yesLabel}
        </button>
        <button
          type="button"
          onClick={() => onChange(false)}
          className={cn(
            'flex-1 py-4 px-6 rounded-lg border-2 font-medium transition-all',
            value === false
              ? 'border-primary-500 bg-primary-50 text-primary-600'
              : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
          )}
        >
          {noLabel}
        </button>
      </div>
      {error && (
        <p className="mt-2 text-sm text-error">{error}</p>
      )}
    </div>
  )
}
