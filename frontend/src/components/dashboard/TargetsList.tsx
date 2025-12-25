import { ArrowRight } from 'lucide-react'
import type { TargetItem } from '@/types/survey'

interface TargetsListProps {
  targets: TargetItem[]
}

function getColor(current: number): string {
  if (current >= 71) return 'border-success'
  if (current >= 41) return 'border-warning'
  return 'border-error'
}

export function TargetsList({ targets }: TargetsListProps) {
  if (targets.length === 0) return null

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Ближайшие цели</h3>
      <div className="space-y-4">
        {targets.map((target, index) => (
          <div
            key={target.key}
            className={`p-4 rounded-lg border-l-4 bg-gray-50 ${getColor(target.current)}`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-gray-900">
                {index + 1}. {target.label}
              </span>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-500">{target.current}</span>
                <ArrowRight className="w-4 h-4 text-gray-400" />
                <span className="text-primary-500 font-medium">{target.next_tier}</span>
              </div>
            </div>
            <p className="text-sm text-gray-600">{target.suggested}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
