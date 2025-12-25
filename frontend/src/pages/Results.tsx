import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Loader2, ArrowLeft } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import promoVideo from '@/assets/video/promo.mp4'
import { Container } from '@/components/layout/Container'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { GaugeCard, RadarChart, DimensionBars, DonutChart, RiskCompositionChart, PercentilesChart } from '@/components/charts'
import { InsightCard } from '@/components/dashboard/InsightCard'
import { TargetsList } from '@/components/dashboard/TargetsList'
import { RecommendationsList } from '@/components/dashboard/RecommendationsList'
import { AlertsList } from '@/components/dashboard/AlertsList'
import { getSurveyResults } from '@/api/surveys'
import type { SurveyResponse } from '@/types/survey'

export function Results() {
  const { id } = useParams<{ id: string }>()
  const [data, setData] = useState<SurveyResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    if (!id) return

    getSurveyResults(id)
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Container>
          <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
            <Loader2 className="w-12 h-12 text-primary-500 animate-spin" />
            <p className="text-gray-500">Загружаем ваши результаты...</p>
          </div>
        </Container>
        <Footer />
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Container>
          <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
            <p className="text-error text-lg">{error || 'Результаты не найдены'}</p>
            <Link to="/">
              <Button variant="secondary">
                <ArrowLeft className="w-4 h-4 mr-2" />
                На главную
              </Button>
            </Link>
          </div>
        </Container>
        <Footer />
      </div>
    )
  }

  const { insights } = data

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <Container className="py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Greeting */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Привет, {insights.user_info.name}! 👋
            </h1>
            <p className="text-lg text-gray-600">Ваш персональный отчёт готов</p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <GaugeCard
              title="Индекс здоровья"
              value={insights.gauges.health_index}
              subtitle="Общий показатель"
            />
            <GaugeCard
              title="Активность"
              value={insights.gauges.activity_score}
              subtitle="Физическая форма"
            />
            <GaugeCard
              title="Восстановление"
              value={insights.gauges.recovery_quality}
              subtitle="Сон и отдых"
            />
            <GaugeCard
              title="Баланс"
              value={insights.gauges.lifestyle_balance}
              subtitle="Образ жизни"
            />
          </div>

          {/* Charts Row */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <RadarChart data={insights.radar} />
            <div className="space-y-6">
              <DimensionBars data={insights.charts.dimensions} />
              <DonutChart data={insights.charts.good_vs_needs_work} />
            </div>
          </div>

          {/* Insights */}
          <div className="mb-8">
            <InsightCard insight={insights.insight} gauges={insights.gauges} />
          </div>

          {/* Alerts */}
          {insights.flags.alerts && insights.flags.alerts.length > 0 && (
            <div className="mb-8">
              <AlertsList alerts={insights.flags.alerts} />
            </div>
          )}

          {/* Risk & Percentiles */}
          <div className="grid min-[950px]:grid-cols-2 gap-6 mb-8">
            <RiskCompositionChart data={insights.charts.risk_composition} />
            <PercentilesChart data={insights.charts.percentiles} />
          </div>

          {/* Targets */}
          <div className="mb-8">
            <TargetsList targets={insights.charts.targets} />
          </div>

          {/* Recommendations */}
          <div className="mb-8">
            <RecommendationsList recommendations={insights.recommendations.top_3} />
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-8 text-center text-white"
          >
            <h2 className="text-2xl font-bold mb-2">
              Готовы улучшить свои результаты?
            </h2>
            <p className="text-white/90 mb-6 max-w-lg mx-auto">
              Получите персональный план трансформации со скидкой 40% — только для участников опроса
            </p>
            <Button
              variant="secondary"
              className="bg-white text-primary-600 hover:bg-gray-100"
              onClick={() => setShowModal(true)}
            >
              Получить персональный план
            </Button>
          </motion.div>

          {/* Promo Modal */}
          <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
            <video
              src={promoVideo}
              autoPlay
              loop
              controls
              className="w-full"
            />
          </Modal>

          {/* Back link */}
          <div className="mt-8 text-center">
            <Link to="/" className="text-primary-500 hover:text-primary-600">
              ← Вернуться на главную
            </Link>
          </div>
        </motion.div>
      </Container>

      <Footer />
    </div>
  )
}
