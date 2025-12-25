import { type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '@/components/ui/Card'

interface QuestionCardProps {
  step: number
  title: string
  subtitle?: string
  children: ReactNode
}

export function QuestionCard({ step, title, subtitle, children }: QuestionCardProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <Card className="max-w-lg mx-auto" padding="lg">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
            {title}
          </h2>
          {subtitle && (
            <p className="text-gray-500 mb-6">{subtitle}</p>
          )}
          <div className="mt-6">
            {children}
          </div>
        </Card>
      </motion.div>
    </AnimatePresence>
  )
}
