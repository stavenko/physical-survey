import { CheckCircle, Target } from 'lucide-react'
import { MiniGauge } from '@/components/charts/MiniGauge'

interface MetricItem {
  label: string
  value: number
}

interface GreetingCardProps {
  name: string
  metrics: MetricItem[]
  strength: string | null
  growthArea: string | null
}

export function GreetingCard({ name, metrics, strength, growthArea }: GreetingCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      {/* Greeting */}
      <h1 className="text-2xl font-bold text-gray-900 mb-4">
        Привет, {name}!
      </h1>

      {/* Metrics row */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-6">
        {metrics.map((metric, index) => (
          <div key={metric.label} className="flex items-center gap-2">
            <MiniGauge value={metric.value} size={40} />
            <span className="text-gray-700">
              {metric.label} — <span className="font-semibold">{metric.value}</span>/100
            </span>
            {index < metrics.length - 1 && (
              <span className="text-gray-300 ml-2 hidden sm:inline">;</span>
            )}
          </div>
        ))}
      </div>

      {/* Strength */}
      {strength && (
        <div className="flex items-start gap-3 mb-3">
          <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
          <p className="text-gray-700">
            <span className="font-medium text-success">Сильная сторона:</span>{' '}
            {strength}
          </p>
        </div>
      )}

      {/* Growth area */}
      {growthArea && (
        <div className="flex items-start gap-3">
          <Target className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
          <p className="text-gray-700">
            <span className="font-medium text-warning">Зона роста:</span>{' '}
            {growthArea}
          </p>
        </div>
      )}
    </div>
  )
}
