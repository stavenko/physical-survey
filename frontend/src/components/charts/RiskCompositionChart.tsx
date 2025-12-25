import ReactECharts from 'echarts-for-react'
import type { RiskItem } from '@/types/survey'

interface RiskCompositionChartProps {
  data: RiskItem[]
}

export function RiskCompositionChart({ data }: RiskCompositionChartProps) {
  if (!data || data.length === 0) return null

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}%',
    },
    legend: {
      orient: 'horizontal',
      bottom: 0,
      textStyle: {
        fontFamily: 'IBM Plex Sans',
        fontSize: 12,
        color: '#5a5f6d',
      },
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['50%', '45%'],
        avoidLabelOverlap: true,
        itemStyle: {
          borderRadius: 4,
          borderColor: '#fff',
          borderWidth: 2,
        },
        label: {
          show: false,
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: 'bold',
            fontFamily: 'IBM Plex Sans',
          },
        },
        data: data.map((item, index) => ({
          value: item.value,
          name: item.label,
          itemStyle: {
            color: [
              '#ef4444', // red
              '#f59e0b', // amber
              '#8b5cf6', // violet
              '#3b82f6', // blue
              '#10b981', // emerald
            ][index % 5],
          },
        })),
      },
    ],
  }

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Состав рисков</h3>
      <ReactECharts option={option} style={{ height: 280, width: '100%' }} />
    </div>
  )
}
