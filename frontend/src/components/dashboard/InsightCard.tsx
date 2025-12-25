import { CheckCircle, Target } from 'lucide-react'
import type { Insight, Gauges } from '@/types/survey'

interface MetricBarProps {
  label: string
  value: number
  maxValue?: number
}

function getBarColor(value: number): string {
  if (value >= 71) return 'bg-success'
  if (value >= 41) return 'bg-warning'
  return 'bg-error'
}

function MetricBar({ label, value, maxValue = 100 }: MetricBarProps) {
  const percentage = (value / maxValue) * 100
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-gray-600 w-40 flex-shrink-0">{label}</span>
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${getBarColor(value)}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="text-sm font-medium text-gray-700 w-12 text-right">{value}/100</span>
    </div>
  )
}

interface InsightCardProps {
  insight: Insight
  gauges: Gauges
}

export function InsightCard({ insight, gauges }: InsightCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <span className="px-3 py-1 bg-primary-50 text-primary-500 rounded-full text-sm font-medium">
          {insight.persona_tag}
        </span>
      </div>

      {/* Key Metrics */}
      <div className="space-y-2 mb-6">
        <MetricBar label="Индекс здоровья" value={gauges.health_index} />
        <MetricBar label="Готовность" value={gauges.readiness} />
        <MetricBar label="Уверенность расчёта" value={gauges.confidence} />
      </div>

      {insight.strengths && insight.strengths.length > 0 && (
        <div className="mb-4">
          <h4 className="flex items-center gap-2 text-success font-medium mb-2">
            <CheckCircle className="w-5 h-5" />
            Сильные стороны
          </h4>
          <ul className="space-y-1 ml-7">
            {insight.strengths.map((strength, index) => (
              <li key={index} className="text-gray-600 text-sm">
                {strength}
              </li>
            ))}
          </ul>
        </div>
      )}

      {insight.improvement_areas && insight.improvement_areas.length > 0 && (
        <div>
          <h4 className="flex items-center gap-2 text-warning font-medium mb-2">
            <Target className="w-5 h-5" />
            Зоны роста
          </h4>
          <ul className="space-y-1 ml-7">
            {insight.improvement_areas.map((area, index) => (
              <li key={index} className="text-gray-600 text-sm">
                {area}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
