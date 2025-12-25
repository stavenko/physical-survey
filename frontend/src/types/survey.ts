export interface SurveyInput {
  name: string
  age: number
  activity_level: 'Низкий' | 'Средний' | 'Высокий' | 'Очень высокий'
  goal: 'Похудение' | 'Набор массы' | 'Поддержание формы' | 'Улучшение здоровья'
  workouts_per_week: number
  sleep_hours: number
  stress_level: number
  water_liters: number
  fastfood_frequency: 'Никогда' | 'Редко' | 'Иногда' | 'Часто' | 'Очень часто'
  smokes: boolean
}

export interface UserInfo {
  name: string
  age: number
  goal: string
}

export interface Gauges {
  health_index: number
  activity_score: number
  recovery_quality: number
  lifestyle_balance: number
  readiness: number
  confidence: number
  cardio_risk: number
  consistency: number
  energy_index: number
  metabolic_load: number
}

export interface Scores {
  activity: number
  sleep: number
  stress: number
  hydration: number
  nutrition: number
  habit_score: number
  smoking: number
  age_modifier: number
  movement_neat: number
  recovery_debt: number
  nutrition_stability: number
}

export interface RadarItem {
  key: string
  label: string
  value: number
}

export interface TargetItem {
  key: string
  label: string
  current: number
  next_tier: number
  suggested: string
}

export interface DimensionItem {
  key: string
  label: string
  value: number
}

export interface PercentileItem {
  key: string
  label: string
  value: number
}

export interface RiskItem {
  key: string
  label: string
  value: number
}

export interface GoodVsNeedsWork {
  good: number
  needs_work: number
}

export interface Charts {
  targets: TargetItem[]
  dimensions: DimensionItem[]
  percentiles: PercentileItem[]
  risk_composition: RiskItem[]
  good_vs_needs_work: GoodVsNeedsWork
}

export interface Insight {
  persona_tag: string
  summary_text: string
  strengths: string[] | null
  improvement_areas: string[] | null
}

export interface Recommendation {
  key: string
  title: string
  why: string
  next_step: string
  priority: number
  category: string
}

export interface Recommendations {
  top_3: Recommendation[]
  all: Recommendation[]
}

export interface Alert {
  key: string
  severity: string
  title: string
  body: string
}

export interface Flags {
  alerts: Alert[] | null
  risk_flags: string[] | null
  data_quality: string[] | null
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
