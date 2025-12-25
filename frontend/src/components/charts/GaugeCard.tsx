import ReactECharts from 'echarts-for-react'

interface GaugeCardProps {
  title: string
  value: number
  maxValue?: number
  subtitle?: string
}

function getColor(value: number): string {
  if (value >= 71) return '#12c97a'
  if (value >= 41) return '#ef963c'
  return '#fa624b'
}

export function GaugeCard({ title, value, maxValue = 100, subtitle }: GaugeCardProps) {
  const color = getColor(value)

  const option = {
    series: [
      {
        type: 'gauge',
        startAngle: 180,
        endAngle: 0,
        min: 0,
        max: maxValue,
        splitNumber: 4,
        pointer: {
          show: false,
        },
        progress: {
          show: true,
          overlap: false,
          roundCap: true,
          clip: false,
          itemStyle: {
            color,
          },
        },
        axisLine: {
          lineStyle: {
            width: 12,
            color: [[1, '#f3f3f4']],
          },
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
        title: {
          show: false,
        },
        detail: {
          fontSize: 32,
          fontWeight: 'bold',
          fontFamily: 'IBM Plex Sans',
          color: '#22252c',
          offsetCenter: [0, '-10%'],
          formatter: '{value}',
        },
        data: [{ value }],
      },
    ],
  }

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <div className="h-32">
        <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
      </div>
      <div className="text-center -mt-2">
        <p className="text-sm font-medium text-gray-700">{title}</p>
        {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
      </div>
    </div>
  )
}
