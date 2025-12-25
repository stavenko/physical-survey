import { AlertTriangle, AlertCircle, Info } from 'lucide-react'
import type { Alert } from '@/types/survey'

interface AlertsListProps {
  alerts: Alert[] | null
}

function getSeverityConfig(severity: string) {
  switch (severity) {
    case 'high':
      return {
        icon: AlertTriangle,
        bg: 'bg-red-50',
        border: 'border-red-200',
        iconColor: 'text-red-500',
        titleColor: 'text-red-700',
      }
    case 'warn':
      return {
        icon: AlertCircle,
        bg: 'bg-yellow-50',
        border: 'border-yellow-200',
        iconColor: 'text-yellow-500',
        titleColor: 'text-yellow-700',
      }
    default:
      return {
        icon: Info,
        bg: 'bg-blue-50',
        border: 'border-blue-200',
        iconColor: 'text-blue-500',
        titleColor: 'text-blue-700',
      }
  }
}

export function AlertsList({ alerts }: AlertsListProps) {
  if (!alerts || alerts.length === 0) return null

  return (
    <div className="space-y-3">
      {alerts.map((alert) => {
        const config = getSeverityConfig(alert.severity)
        const Icon = config.icon

        return (
          <div
            key={alert.key}
            className={`p-4 rounded-lg border ${config.bg} ${config.border}`}
          >
            <div className="flex items-start gap-3">
              <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${config.iconColor}`} />
              <div>
                <h4 className={`font-medium ${config.titleColor}`}>{alert.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{alert.body}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
