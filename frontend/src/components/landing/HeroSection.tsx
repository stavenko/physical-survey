import { Link } from 'react-router-dom'
import { Gift, Clock } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { CountdownTimer } from '@/components/ui/CountdownTimer'

export function HeroSection() {
  return (
    <section className="bg-white py-12 md:py-20">
      <Container size="md">
        <div className="flex flex-col items-center text-center">
          {/* Timer bar */}
          <div className="inline-flex items-center gap-2 bg-error/10 text-error px-4 py-2 rounded-full mb-8">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-medium">
              Скидка 40% истекает через: <CountdownTimer />
            </span>
          </div>

          {/* Exclusive badge */}
          <p className="text-primary-500 font-medium mb-4">
            Эксклюзив для подписчиков Physical
          </p>

          {/* Main headline */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            УЗНАЙ СВОЙ ИНДЕКС ЗДОРОВЬЯ
            <br />
            <span className="text-primary-500">И ПОЛУЧИ ПЕРСОНАЛЬНЫЙ ПЛАН</span>
            <br />
            ТРАНСФОРМАЦИИ СО СКИДКОЙ 40%
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-gray-500 mb-8 max-w-xl">
            Пройди короткий опрос — мы покажем твои точки роста
            и составим план, который реально работает.
          </p>

          {/* Step indicator */}
          <div className="flex items-center gap-2 md:gap-4 bg-gray-50 px-4 md:px-6 py-3 rounded-full mb-8 text-sm md:text-base">
            <span className="flex items-center gap-1">
              <span className="w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs font-bold">1</span>
              <span className="text-gray-700">Опрос 2 мин</span>
            </span>
            <span className="text-gray-300">→</span>
            <span className="flex items-center gap-1">
              <span className="w-6 h-6 bg-primary-100 text-primary-500 rounded-full flex items-center justify-center text-xs font-bold">2</span>
              <span className="text-gray-500">Индекс здоровья</span>
            </span>
            <span className="text-gray-300">→</span>
            <span className="flex items-center gap-1">
              <span className="w-6 h-6 bg-primary-100 text-primary-500 rounded-full flex items-center justify-center text-xs font-bold">3</span>
              <span className="text-gray-500">Скидка 40%</span>
            </span>
          </div>

          {/* CTA */}
          <Link to="/survey">
            <Button size="lg" className="px-8">
              Начать бесплатный опрос →
            </Button>
          </Link>
          <p className="text-gray-400 text-sm mt-3">
            Это займёт всего 2 минуты
          </p>

          {/* Bonus */}
          <div className="flex items-center gap-2 mt-8 text-success">
            <Gift className="w-5 h-5" />
            <span className="font-medium">
              Бонус: Чек-лист "7 дней к новым привычкам" в подарок
            </span>
          </div>
        </div>
      </Container>
    </section>
  )
}
