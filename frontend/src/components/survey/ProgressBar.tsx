import { cn } from '@/lib/utils'

interface ProgressBarProps {
  currentStep: number
  totalSteps: number
  sectionTitle: string
  sectionIndex: number
  totalSections: number
  className?: string
}

export function ProgressBar({
  currentStep,
  totalSteps,
  sectionTitle,
  sectionIndex,
  totalSections,
  className,
}: ProgressBarProps) {
  const progress = (currentStep / totalSteps) * 100

  return (
    <div className={cn('w-full', className)}>
      {/* Section indicator */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-1 rounded-full">
          Раздел {sectionIndex + 1}/{totalSections}
        </span>
        <span className="text-sm font-medium text-gray-700">{sectionTitle}</span>
      </div>

      {/* Progress bar */}
      <div className="flex justify-between text-sm text-gray-500 mb-2">
        <span>Вопрос {currentStep} из {totalSteps}</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary-500 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Section dots */}
      <div className="flex justify-center gap-2 mt-3">
        {Array.from({ length: totalSections }).map((_, i) => (
          <div
            key={i}
            className={cn(
              'w-2 h-2 rounded-full transition-colors',
              i < sectionIndex
                ? 'bg-primary-500'
                : i === sectionIndex
                  ? 'bg-primary-400'
                  : 'bg-gray-300'
            )}
          />
        ))}
      </div>
    </div>
  )
}
