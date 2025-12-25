import type { DimensionItem } from '@/types/survey'

interface DimensionBarsProps {
  data: DimensionItem[]
}

function getColor(value: number): string {
  if (value >= 71) return 'bg-success'
  if (value >= 41) return 'bg-warning'
  return 'bg-error'
}

function getTextColor(value: number): string {
  if (value >= 71) return 'text-success'
  if (value >= 41) return 'text-warning'
  return 'text-error'
}

export function DimensionBars({ data }: DimensionBarsProps) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Показатели по категориям</h3>
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.key}>
            <div className="flex justify-between mb-1">
              <span className="text-sm text-gray-700">{item.label}</span>
              <span className={`text-sm font-medium ${getTextColor(item.value)}`}>
                {item.value}
              </span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${getColor(item.value)}`}
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
