import { useParams, Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/layout/Container'

export function Results() {
  const { id } = useParams<{ id: string }>()

  return (
    <Container>
      <div className="min-h-screen flex flex-col items-center justify-center gap-8">
        <h1 className="text-3xl font-bold text-gray-900">Results Dashboard</h1>
        <p className="text-lg text-gray-500 text-center max-w-md">
          Survey ID: {id}
        </p>
        <p className="text-gray-500">Charts and insights - coming in Phase 4</p>
        <Link to="/">
          <Button variant="secondary">Back to Home</Button>
        </Link>
      </div>
    </Container>
  )
}
