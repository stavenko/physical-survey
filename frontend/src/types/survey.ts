export interface SurveyInput {
  name: string
  age: number
  activity_level: 'sedentary' | 'light' | 'moderate' | 'active'
  goal: 'lose_weight' | 'gain_muscle' | 'maintain' | 'improve_health'
  workouts_per_week: number
  sleep_hours: number
  stress_level: number
  water_liters: number
  fastfood_frequency: 'never' | 'rarely' | 'sometimes' | 'often' | 'daily'
  smokes: boolean
}

export interface UserInfo {
  name: string
  age: number
  activity_level: string
  goal: string
}

export interface Gauge {
  value: number
  label: string
  color: string
}

export interface Gauges {
  health_index: Gauge
  activity: Gauge
  recovery: Gauge
  balance: Gauge
}

export interface Scores {
  activity: number
  sleep: number
  stress: number
  hydration: number
  nutrition: number
  habits: number
}

export interface RadarItem {
  dimension: string
  value: number
}

export interface DimensionItem {
  dimension: string
  score: number
  status: 'good' | 'moderate' | 'poor'
  label: string
}

export interface Charts {
  donut_good_percent: number
  dimensions: DimensionItem[]
}

export interface Insight {
  persona_tag: string
  summary: string
  strengths: string[]
  improvement_areas: string[]
}

export interface Recommendation {
  priority: number
  title: string
  description: string
  action_plan: string
}

export interface Recommendations {
  top_3: Recommendation[]
}

export interface Flag {
  type: string
  severity: 'warning' | 'critical'
  message: string
}

export interface Flags {
  alerts: Flag[]
}

export interface InsightsResponse {
  id: string
  survey_id: string
  created_at: string
  user_info: UserInfo
  gauges: Gauges
  scores: Scores
  radar: RadarItem[]
  charts: Charts
  insight: Insight
  recommendations: Recommendations
  flags: Flags
  version: string
}

export interface Survey {
  id: string
  created_at: string
  name: string
  age: number
  activity_level: string
  goal: string
  workouts_per_week: number
  sleep_hours: number
  stress_level: number
  water_liters: number
  fastfood_frequency: string
  smokes: boolean
}

export interface SurveyResponse {
  survey: Survey
  insights: InsightsResponse
}
