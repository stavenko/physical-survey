import { Link } from 'react-router-dom'
import { Rocket, Lock } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { CountdownTimer } from '@/components/ui/CountdownTimer'

export function UrgencySection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <Container size="md">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            Твой шанс изменить всё — СЕЙЧАС
          </h2>

          {/* Timer box */}
          <div className="bg-gray-50 rounded-2xl p-8 mb-8 w-full max-w-md">
            <p className="text-gray-500 mb-4">Скидка 40% сгорает через:</p>
            <CountdownTimer variant="large" />
          </div>

          {/* Emotional copy */}
          <div className="text-gray-700 mb-8 max-w-lg space-y-4">
            <p>
              Ты уже много раз откладывал.
              <br />
              <span className="text-gray-500">
                "С понедельника", "после праздников", "когда будет время".
              </span>
            </p>
            <p className="font-medium text-gray-900">
              Но идеального момента не будет.
              <br />
              Есть только этот — прямо сейчас.
            </p>
            <p>
              Сделай маленький шаг: пройди бесплатный опрос за 2 минуты.
              <br />
              Мы покажем, с чего начать — а дальше поведём за руку.
            </p>
          </div>

          {/* Final CTA */}
          <Link to="/survey">
            <Button size="lg" className="px-8 py-4 text-lg">
              <Rocket className="w-5 h-5 mr-2" />
              Начать бесплатный опрос
            </Button>
          </Link>
          <p className="text-gray-400 text-sm mt-3">
            После опроса — твой индекс здоровья + скидка 40%
          </p>

          {/* Trust badge */}
          <div className="flex items-center gap-2 mt-8 text-gray-400 text-sm">
            <Lock className="w-4 h-4" />
            <span>Мы не передаём данные третьим лицам</span>
          </div>
        </div>
      </Container>
    </section>
  )
}
