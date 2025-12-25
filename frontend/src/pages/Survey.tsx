import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/layout/Container'

export function Survey() {
  return (
    <Container>
      <div className="min-h-screen flex flex-col items-center justify-center gap-8">
        <h1 className="text-3xl font-bold text-gray-900">Survey</h1>
        <p className="text-lg text-gray-500 text-center max-w-md">
          10-step wizard - coming in Phase 3
        </p>
        <div className="flex gap-4">
          <Link to="/">
            <Button variant="secondary">Back</Button>
          </Link>
          <Link to="/results/demo">
            <Button>View Demo Results</Button>
          </Link>
        </div>
      </div>
    </Container>
  )
}
