from datetime import datetime
from enum import Enum
from typing import Any
from uuid import UUID

from pydantic import BaseModel, Field


# --- Enums (match Go algorithm) ---


class ActivityLevel(str, Enum):
    LOW = "Низкий"
    MEDIUM = "Средний"
    HIGH = "Высокий"
    VERY_HIGH = "Очень высокий"


class Goal(str, Enum):
    FAT_LOSS = "Похудение"
    MASS_GAIN = "Набор массы"
    MAINTAIN = "Поддержание формы"
    HEALTH = "Улучшение здоровья"


class FastFoodFrequency(str, Enum):
    NEVER = "Никогда"
    RARELY = "Редко"
    SOMETIMES = "Иногда"
    OFTEN = "Часто"
    VERY_OFTEN = "Очень часто"


# --- Survey Input ---


class SurveyCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    age: int = Field(..., ge=18, le=80)
    activity_level: ActivityLevel
    goal: Goal
    workouts_per_week: int = Field(..., ge=0, le=7)
    sleep_hours: float = Field(..., ge=4.0, le=12.0)
    stress_level: int = Field(..., ge=1, le=10)
    water_liters: float = Field(..., ge=0.0, le=5.0)
    fastfood_frequency: FastFoodFrequency
    smokes: bool


class Survey(BaseModel):
    id: UUID
    created_at: datetime
    name: str
    age: int
    activity_level: ActivityLevel
    goal: Goal
    workouts_per_week: int
    sleep_hours: float
    stress_level: int
    water_liters: float
    fastfood_frequency: FastFoodFrequency
    smokes: bool


# --- Insights (from algorithm) ---


class Gauges(BaseModel):
    health_index: int
    activity_score: int
    recovery_quality: int
    lifestyle_balance: int
    energy_index: int
    metabolic_load: int
    cardio_risk: int
    consistency: int
    readiness: int
    confidence: int


class Scores(BaseModel):
    activity: int
    sleep: int
    stress: int
    hydration: int
    nutrition: int
    smoking: int
    age_modifier: int
    movement_neat: int
    recovery_debt: int
    nutrition_stability: int
    habit_score: int


class RadarPoint(BaseModel):
    key: str
    label: str
    value: int


class ChartPoint(BaseModel):
    key: str
    label: str
    value: int


class Donut(BaseModel):
    good: int
    needs_work: int


class Target(BaseModel):
    key: str
    label: str
    current: int
    next_tier: int
    suggested: str


class Charts(BaseModel):
    dimensions: list[ChartPoint]
    good_vs_needs_work: Donut
    risk_composition: list[ChartPoint]
    percentiles: list[ChartPoint]
    targets: list[Target]


class Insight(BaseModel):
    summary_text: str
    strengths: list[str] | None = None
    improvement_areas: list[str] | None = None
    persona_tag: str


class Alert(BaseModel):
    key: str
    severity: str
    title: str
    body: str


class Recommendation(BaseModel):
    key: str
    title: str
    why: str
    next_step: str
    priority: int
    category: str


class Recommendations(BaseModel):
    top_3: list[Recommendation]
    all: list[Recommendation]


class Flags(BaseModel):
    risk_flags: list[str] | None = None
    data_quality: list[str] | None = None
    alerts: list[Alert] | None = None


class UserInfo(BaseModel):
    name: str
    age: int
    goal: str


class Debug(BaseModel):
    sub_scores: dict[str, int] | None = None
    weights: dict[str, int] | None = None
    notes: list[str] | None = None


class AlgorithmResponse(BaseModel):
    user: UserInfo
    gauges: Gauges
    scores: Scores
    radar: list[RadarPoint]
    charts: Charts
    insight: Insight
    recommendations: Recommendations
    flags: Flags
    debug: Debug
    generated_at: str
    version: str


# --- Insights (stored in DB) ---


class InsightsRecord(BaseModel):
    id: UUID
    survey_id: UUID
    created_at: datetime
    user_info: dict[str, Any]
    gauges: dict[str, Any]
    scores: dict[str, Any]
    radar: list[dict[str, Any]]
    charts: dict[str, Any]
    insight: dict[str, Any]
    recommendations: dict[str, Any]
    flags: dict[str, Any]
    version: str


# --- API Response ---


class SurveyResponse(BaseModel):
    survey: Survey
    insights: InsightsRecord
