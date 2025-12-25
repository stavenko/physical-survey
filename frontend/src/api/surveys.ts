import type { SurveyInput, SurveyResponse } from '@/types/survey'
import { getConfig } from '@/lib/config'

export async function submitSurvey(data: SurveyInput): Promise<SurveyResponse> {
  const { apiUrl } = getConfig()
  const response = await fetch(`${apiUrl}/surveys`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error(`Failed to submit survey: ${response.status}`)
  }

  return response.json() as Promise<SurveyResponse>
}

export async function getSurveyResults(id: string): Promise<SurveyResponse> {
  const { apiUrl } = getConfig()
  const response = await fetch(`${apiUrl}/surveys/${id}`)

  if (!response.ok) {
    throw new Error(`Failed to fetch survey results: ${response.status}`)
  }

  return response.json() as Promise<SurveyResponse>
}
