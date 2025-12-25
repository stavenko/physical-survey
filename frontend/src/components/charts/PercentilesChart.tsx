import ReactECharts from 'echarts-for-react'
import type { PercentileItem } from '@/types/survey'

interface PercentilesChartProps {
  data: PercentileItem[]
}

function getColor(value: number): string {
  if (value >= 70) return '#12c97a'
  if (value >= 40) return '#ef963c'
  return '#ef4444'
}

export function PercentilesChart({ data }: PercentilesChartProps) {
  if (!data || data.length === 0) return null

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
      formatter: (params: { name: string; value: number }[]) => {
        const item = params[0]
        return `${item.name}: ${item.value}%`
      },
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '10%',
      containLabel: true,
    },
    xAxis: {
      type: 'value',
      max: 100,
      axisLabel: {
        formatter: '{value}%',
        fontFamily: 'IBM Plex Sans',
        fontSize: 11,
        color: '#5a5f6d',
      },
      splitLine: {
        lineStyle: {
          color: '#e5e7eb',
        },
      },
    },
    yAxis: {
      type: 'category',
      data: data.map((d) => d.label),
      axisLabel: {
        fontFamily: 'IBM Plex Sans',
        fontSize: 12,
        color: '#374151',
      },
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
    },
    series: [
      {
        type: 'bar',
        data: data.map((d) => ({
          value: d.value,
          itemStyle: {
            color: getColor(d.value),
            borderRadius: [0, 4, 4, 0],
          },
        })),
        barWidth: '60%',
        label: {
          show: true,
          position: 'right',
          formatter: '{c}%',
          fontFamily: 'IBM Plex Sans',
          fontSize: 11,
          color: '#374151',
        },
      },
    ],
  }

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Перцентили</h3>
      <p className="text-sm text-gray-500 mb-3">Ваш результат относительно популяции</p>
      <ReactECharts option={option} style={{ height: 220, width: '100%' }} />
    </div>
  )
}
