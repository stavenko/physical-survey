import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

const testimonials = [
  {
    name: 'Анна',
    age: 34,
    text: 'Думала, опять очередная диета. Но тут всё по-другому: без голодовок, без срывов. За 3 месяца минус 8 кг и наконец-то энергия на жизнь!',
  },
  {
    name: 'Дмитрий',
    age: 42,
    text: 'Я скептик, но цифры не врут: давление в норме, сахар стабильный, а я просто ем нормально. Магия.',
  },
  {
    name: 'Мария',
    age: 29,
    text: 'После родов не могла вернуться в форму 2 года. Здесь получилось за 4 месяца — и без ущерба для ГВ.',
  },
]

export function SocialProofSection() {
  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <Container>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-12">
          Более 12 000 человек уже прошли трансформацию
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="flex flex-col">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-warning text-warning"
                  />
                ))}
              </div>
              <p className="text-gray-700 flex-1 mb-4">
                "{testimonial.text}"
              </p>
              <p className="text-gray-500 text-sm">
                — {testimonial.name}, {testimonial.age} {testimonial.age === 29 ? 'лет' : 'года'}
              </p>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link to="/survey">
            <Button size="lg">
              Пройти опрос за 2 минуты →
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  )
}
