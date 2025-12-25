import { CheckCircle, Target } from 'lucide-react'
import type { Insight } from '@/types/survey'

interface InsightCardProps {
  insight: Insight
}

export function InsightCard({ insight }: InsightCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <span className="px-3 py-1 bg-primary-50 text-primary-500 rounded-full text-sm font-medium">
          {insight.persona_tag}
        </span>
      </div>

      <p className="text-gray-700 mb-6 leading-relaxed">{insight.summary_text}</p>

      {insight.strengths.length > 0 && (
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

      {insight.improvement_areas.length > 0 && (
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
