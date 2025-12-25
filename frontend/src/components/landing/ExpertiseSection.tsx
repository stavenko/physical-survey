import { Link } from 'react-router-dom'
import { Users, Target, FlaskConical, Calendar, CheckCircle } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'

const trustPoints = [
  {
    icon: Users,
    title: 'Команда экспертов',
    shortLabel: 'Эксперты',
    description: 'Нутрициологи, тренеры и врачи с медицинским образованием',
  },
  {
    icon: Target,
    title: 'Индивидуальный подход',
    shortLabel: 'Подход',
    description: 'Никаких шаблонов — план строится под твой ритм жизни',
  },
  {
    icon: FlaskConical,
    title: 'Научная база',
    shortLabel: 'Наука',
    description: 'Методология основана на доказательной медицине и нутрициологии',
  },
  {
    icon: Calendar,
    title: '10 лет на рынке',
    shortLabel: '10 лет',
    description: 'Мы начали в 2015 и знаем, что работает, а что — нет',
  },
  {
    icon: CheckCircle,
    title: '12 000+ успешных трансформаций',
    shortLabel: '12 000+',
    description: 'Реальные результаты реальных людей',
  },
]

export function ExpertiseSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-4">
          Почему нам доверяют?
        </h2>

        {/* Icon bar */}
        <div className="flex justify-center gap-4 md:gap-8 mb-12 flex-wrap">
          {trustPoints.map((point) => (
            <div
              key={point.title}
              className="flex flex-col items-center gap-2 p-3"
            >
              <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center">
                <point.icon className="w-6 h-6 text-primary-500" />
              </div>
              <span className="text-xs text-gray-500 text-center">
                {point.shortLabel}
              </span>
            </div>
          ))}
        </div>

        {/* Detailed list */}
        <div className="max-w-2xl mx-auto space-y-6 mb-12">
          {trustPoints.map((point) => (
            <div key={point.title} className="flex gap-4">
              <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <point.icon className="w-5 h-5 text-primary-500" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {point.title}
                </h3>
                <p className="text-gray-500">
                  {point.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/survey">
            <Button size="lg">
              Пройти бесплатный опрос →
            </Button>
          </Link>
          <p className="text-gray-400 text-sm mt-3">
            10 вопросов · 2 минуты · Без регистрации
          </p>
        </div>
      </Container>
    </section>
  )
}
