import type { SurveyInput, SurveyResponse } from '@/types/survey'

const API_BASE = '/api/v1'

export async function submitSurvey(data: SurveyInput): Promise<SurveyResponse> {
  const response = await fetch(`${API_BASE}/surveys`, {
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
  const response = await fetch(`${API_BASE}/surveys/${id}`)

  if (!response.ok) {
    throw new Error(`Failed to fetch survey results: ${response.status}`)
  }

  return response.json() as Promise<SurveyResponse>
}
