import { Link } from 'react-router-dom'
import { UtensilsCrossed, Dumbbell, TrendingUp, MessageCircleHeart, RefreshCw, Infinity } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

const benefits = [
  {
    icon: UtensilsCrossed,
    title: 'Без экстремальных диет',
    description: 'Никаких голодовок и запретов. Ты будешь есть вкусно и достаточно — просто осознанно.',
  },
  {
    icon: Dumbbell,
    title: 'Без изнурительных тренировок',
    description: '30-40 минут активности, которая тебе нравится. Не надо жить в зале.',
  },
  {
    icon: TrendingUp,
    title: 'Шаг за шагом',
    description: 'Понятный процесс с маленькими победами каждую неделю. Мы не торопим — мы ведём.',
  },
  {
    icon: MessageCircleHeart,
    title: 'Эмпатичная поддержка',
    description: 'Кураторы, которые понимают. Без осуждения, с заботой.',
  },
  {
    icon: RefreshCw,
    title: 'Мягкая адаптация',
    description: 'Новые привычки встраиваются в твою жизнь постепенно. Без стресса и откатов.',
  },
  {
    icon: Infinity,
    title: 'Результат навсегда',
    description: 'Вкусная еда, приятная активность и красивое отражение в зеркале — это твой новый стиль жизни.',
  },
]

export function ComfortSection() {
  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <Container>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-12">
          Забудь о жёстких диетах и изнурительных тренировках
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="flex gap-4">
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <benefit.icon className="w-5 h-5 text-success" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {benefit.title}
                </h3>
                <p className="text-gray-500 text-sm">
                  {benefit.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link to="/survey">
            <Button size="lg">
              Узнать свой индекс здоровья →
            </Button>
          </Link>
          <p className="text-gray-400 text-sm mt-3">
            Бесплатный опрос · 2 минуты
          </p>
        </div>
      </Container>
    </section>
  )
}
