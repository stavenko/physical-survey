import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

const STORAGE_KEY = 'promo_expires'
const PROMO_DURATION_MS = 12 * 60 * 60 * 1000 // 12 hours

function getExpiryTime(): Date {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    return new Date(stored)
  }

  const expires = new Date(Date.now() + PROMO_DURATION_MS)
  localStorage.setItem(STORAGE_KEY, expires.toISOString())
  return expires
}

function formatTime(ms: number): { hours: string; minutes: string; seconds: string } {
  if (ms <= 0) {
    return { hours: '00', minutes: '00', seconds: '00' }
  }

  const totalSeconds = Math.floor(ms / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return {
    hours: hours.toString().padStart(2, '0'),
    minutes: minutes.toString().padStart(2, '0'),
    seconds: seconds.toString().padStart(2, '0'),
  }
}

interface CountdownTimerProps {
  variant?: 'compact' | 'large'
  className?: string
}

export function CountdownTimer({ variant = 'compact', className }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<number>(0)

  useEffect(() => {
    const expiryTime = getExpiryTime()

    const updateTimer = () => {
      const now = Date.now()
      const remaining = expiryTime.getTime() - now
      setTimeLeft(Math.max(0, remaining))
    }

    updateTimer()
    const interval = setInterval(updateTimer, 1000)

    return () => clearInterval(interval)
  }, [])

  const { hours, minutes, seconds } = formatTime(timeLeft)

  if (variant === 'large') {
    return (
      <div className={cn('flex items-center justify-center gap-4', className)}>
        <TimeBlock value={hours} label="часов" />
        <span className="text-4xl font-bold text-gray-900">:</span>
        <TimeBlock value={minutes} label="мин" />
        <span className="text-4xl font-bold text-gray-900">:</span>
        <TimeBlock value={seconds} label="сек" />
      </div>
    )
  }

  return (
    <span className={cn('font-mono font-semibold', className)}>
      {hours}:{minutes}:{seconds}
    </span>
  )
}

function TimeBlock({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-gray-900 text-white text-4xl md:text-5xl font-bold px-4 py-3 rounded-lg min-w-[80px] text-center">
        {value}
      </div>
      <span className="text-gray-500 text-sm mt-1">{label}</span>
    </div>
  )
}
