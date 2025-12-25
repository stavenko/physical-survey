import ReactECharts from 'echarts-for-react'

interface MiniGaugeProps {
  value: number
  maxValue?: number
  size?: number
}

function getColor(value: number): string {
  if (value >= 71) return '#12c97a'
  if (value >= 41) return '#ef963c'
  return '#ef4444'
}

export function MiniGauge({ value, maxValue = 100, size = 48 }: MiniGaugeProps) {
  const color = getColor(value)

  const option = {
    series: [
      {
        type: 'gauge',
        startAngle: 90,
        endAngle: -270,
        radius: '90%',
        center: ['50%', '50%'],
        pointer: { show: false },
        progress: {
          show: true,
          overlap: false,
          roundCap: true,
          clip: false,
          itemStyle: {
            color: color,
          },
        },
        axisLine: {
          lineStyle: {
            width: 4,
            color: [[1, '#e5e7eb']],
          },
        },
        splitLine: { show: false },
        axisTick: { show: false },
        axisLabel: { show: false },
        data: [{ value: value, name: '' }],
        title: { show: false },
        detail: { show: false },
        min: 0,
        max: maxValue,
      },
    ],
  }

  return (
    <ReactECharts
      option={option}
      style={{ height: size, width: size }}
      opts={{ renderer: 'svg' }}
    />
  )
}
