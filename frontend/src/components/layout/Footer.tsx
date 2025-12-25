import { Container } from './Container'
import { Lock } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8">
      <Container>
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 text-sm">
            <Lock className="w-4 h-4" />
            <span>Мы не передаём данные третьим лицам</span>
          </div>
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Physical. Все права защищены.
          </p>
        </div>
      </Container>
    </footer>
  )
}
