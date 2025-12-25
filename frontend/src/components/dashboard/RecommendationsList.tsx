import { Lightbulb, ArrowRight } from 'lucide-react'
import type { Recommendation } from '@/types/survey'

interface RecommendationsListProps {
  recommendations: Recommendation[]
}

function getCategoryColor(category: string): string {
  switch (category) {
    case 'sleep':
      return 'bg-indigo-50 text-indigo-600 border-indigo-200'
    case 'stress':
      return 'bg-purple-50 text-purple-600 border-purple-200'
    case 'nutrition':
      return 'bg-green-50 text-green-600 border-green-200'
    case 'hydration':
      return 'bg-blue-50 text-blue-600 border-blue-200'
    case 'activity':
      return 'bg-orange-50 text-orange-600 border-orange-200'
    case 'habits':
      return 'bg-pink-50 text-pink-600 border-pink-200'
    case 'recovery':
      return 'bg-teal-50 text-teal-600 border-teal-200'
    default:
      return 'bg-gray-50 text-gray-600 border-gray-200'
  }
}

function getCategoryLabel(category: string): string {
  switch (category) {
    case 'sleep':
      return 'Сон'
    case 'stress':
      return 'Стресс'
    case 'nutrition':
      return 'Питание'
    case 'hydration':
      return 'Вода'
    case 'activity':
      return 'Активность'
    case 'habits':
      return 'Привычки'
    case 'recovery':
      return 'Восстановление'
    default:
      return category
  }
}

export function RecommendationsList({ recommendations }: RecommendationsListProps) {
  if (!recommendations || recommendations.length === 0) return null

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900 mb-4">
        <Lightbulb className="w-5 h-5 text-primary-500" />
        Рекомендации
      </h3>
      <div className="space-y-4">
        {recommendations.map((rec, index) => (
          <div
            key={rec.key}
            className="p-4 rounded-lg bg-gray-50 border border-gray-100"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary-500 text-white text-sm font-medium">
                  {index + 1}
                </span>
                <h4 className="font-medium text-gray-900">{rec.title}</h4>
              </div>
              <span className={`px-2 py-0.5 text-xs font-medium rounded border ${getCategoryColor(rec.category)}`}>
                {getCategoryLabel(rec.category)}
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-2">{rec.why}</p>
            <div className="flex items-center gap-2 text-sm text-primary-600">
              <ArrowRight className="w-4 h-4" />
              <span>{rec.next_step}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
