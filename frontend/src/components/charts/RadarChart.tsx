import ReactECharts from 'echarts-for-react'
import type { RadarItem } from '@/types/survey'

interface RadarChartProps {
  data: RadarItem[]
}

export function RadarChart({ data }: RadarChartProps) {
  const indicators = data.map((item) => ({
    name: item.label,
    max: 100,
  }))

  const values = data.map((item) => item.value)

  const option = {
    radar: {
      indicator: indicators,
      shape: 'polygon',
      splitNumber: 4,
      axisName: {
        color: '#30333d',
        fontSize: 12,
        fontFamily: 'IBM Plex Sans',
      },
      splitLine: {
        lineStyle: {
          color: '#e0e8f6',
        },
      },
      splitArea: {
        show: true,
        areaStyle: {
          color: ['#fff', '#f3f3f4'],
        },
      },
      axisLine: {
        lineStyle: {
          color: '#e0e8f6',
        },
      },
    },
    series: [
      {
        type: 'radar',
        data: [
          {
            value: values,
            name: 'Показатели',
            areaStyle: {
              color: 'rgba(43, 80, 237, 0.2)',
            },
            lineStyle: {
              color: '#2b50ed',
              width: 2,
            },
            itemStyle: {
              color: '#2b50ed',
            },
          },
        ],
      },
    ],
    tooltip: {
      trigger: 'item',
      formatter: (params: { name: string; value: number[] }) => {
        const lines = data.map((item, i) => `${item.label}: ${params.value[i]}`)
        return lines.join('<br/>')
      },
    },
  }

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Профиль здоровья</h3>
      <ReactECharts option={option} style={{ height: 300, width: '100%' }} />
    </div>
  )
}
