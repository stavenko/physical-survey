import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { SurveyForm } from '@/components/survey/SurveyForm'

export function Survey() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Container size="md">
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            На главную
          </Link>
        </div>

        <SurveyForm />
      </Container>
    </div>
  )
}
