import ReactECharts from 'echarts-for-react'
import type { GoodVsNeedsWork } from '@/types/survey'

interface DonutChartProps {
  data: GoodVsNeedsWork
}

export function DonutChart({ data }: DonutChartProps) {
  const option = {
    series: [
      {
        type: 'pie',
        radius: ['55%', '75%'],
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: 'center',
          formatter: `{a|${data.good}%}\n{b|в норме}`,
          rich: {
            a: {
              fontSize: 28,
              fontWeight: 'bold',
              fontFamily: 'IBM Plex Sans',
              color: '#12c97a',
              lineHeight: 36,
            },
            b: {
              fontSize: 14,
              fontFamily: 'IBM Plex Sans',
              color: '#5a5f6d',
              lineHeight: 20,
            },
          },
        },
        labelLine: {
          show: false,
        },
        data: [
          {
            value: data.good,
            name: 'В норме',
            itemStyle: { color: '#12c97a' },
          },
          {
            value: data.needs_work,
            name: 'Требует внимания',
            itemStyle: { color: '#ef963c' },
          },
        ],
      },
    ],
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}%',
    },
  }

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Общий баланс</h3>
      <ReactECharts option={option} style={{ height: 200, width: '100%' }} />
      <div className="flex justify-center gap-4 text-sm mt-2">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-success" />
          <span className="text-gray-600">В норме</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-warning" />
          <span className="text-gray-600">Требует внимания</span>
        </div>
      </div>
    </div>
  )
}
