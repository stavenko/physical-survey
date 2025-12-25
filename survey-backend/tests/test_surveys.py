import httpx
import pytest
import respx
from httpx import AsyncClient


MOCK_ALGORITHM_RESPONSE = {
    "user": {"name": "Тест", "age": 30, "goal": "Улучшение здоровья"},
    "gauges": {
        "health_index": 75,
        "activity_score": 80,
        "recovery_quality": 70,
        "lifestyle_balance": 72,
        "energy_index": 68,
        "metabolic_load": 35,
        "cardio_risk": 25,
        "consistency": 78,
        "readiness": 65,
        "confidence": 88,
    },
    "scores": {
        "activity": 80,
        "sleep": 75,
        "stress": 60,
        "hydration": 85,
        "nutrition": 70,
        "smoking": 90,
        "age_modifier": 85,
        "movement_neat": 65,
        "recovery_debt": 30,
        "nutrition_stability": 68,
        "habit_score": 77,
    },
    "radar": [
        {"key": "activity", "label": "Активность", "value": 80},
        {"key": "neat", "label": "Движение (NEAT)", "value": 65},
        {"key": "sleep", "label": "Сон", "value": 75},
        {"key": "stress", "label": "Стресс", "value": 60},
        {"key": "hydration", "label": "Вода", "value": 85},
        {"key": "nutrition", "label": "Питание", "value": 70},
        {"key": "habits", "label": "Привычки", "value": 77},
    ],
    "charts": {
        "dimensions": [
            {"key": "activity", "label": "Активность", "value": 80},
            {"key": "sleep", "label": "Сон", "value": 75},
        ],
        "good_vs_needs_work": {"good": 72, "needs_work": 28},
        "risk_composition": [
            {"key": "smoking_risk", "label": "Курение", "value": 10},
        ],
        "percentiles": [
            {"key": "health_pct", "label": "Индекс здоровья", "value": 78},
        ],
        "targets": [
            {
                "key": "sleep",
                "label": "Сон",
                "current": 68,
                "next_tier": 82,
                "suggested": "Добавьте +30 минут ко сну.",
            },
        ],
    },
    "insight": {
        "summary_text": "Привет, Тест! Индекс здоровья — 75/100.",
        "strengths": ["Хорошая активность"],
        "improvement_areas": ["Снизьте стресс"],
        "persona_tag": "Стабильный прогрессор",
    },
    "recommendations": {
        "top_3": [
            {
                "key": "sleep_upgrade",
                "title": "Улучшить сон",
                "why": "Сон влияет на восстановление",
                "next_step": "Спите 7-8 часов",
                "priority": 88,
                "category": "sleep",
            },
        ],
        "all": [],
    },
    "flags": {
        "risk_flags": [],
        "data_quality": [],
        "alerts": [],
    },
    "debug": {
        "sub_scores": {"activity": 80, "sleep": 75},
        "weights": {"activity": 20, "sleep": 20},
        "notes": [],
    },
    "generated_at": "2024-01-01T12:00:00Z",
    "version": "insights.v2",
}


@pytest.mark.asyncio
@respx.mock
async def test_create_survey_valid(client: AsyncClient, clean_tables: None) -> None:
    """Test creating a survey with valid input returns 200 with survey + insights."""
    # Mock algorithm backend response
    respx.post("http://algorithm-backend:8081/api/v1/calculate").mock(
        return_value=httpx.Response(200, json=MOCK_ALGORITHM_RESPONSE)
    )

    response = await client.post(
        "/api/v1/surveys",
        json={
            "name": "Тест",
            "age": 30,
            "activity_level": "Средний",
            "goal": "Улучшение здоровья",
            "workouts_per_week": 3,
            "sleep_hours": 7.5,
            "stress_level": 5,
            "water_liters": 2.0,
            "fastfood_frequency": "Редко",
            "smokes": False,
        },
    )

    assert response.status_code == 200
    data = response.json()
    assert "survey" in data
    assert "insights" in data
    assert data["insights"]["version"] == "insights.v2"
    assert data["survey"]["name"] == "Тест"
    assert data["survey"]["age"] == 30


@pytest.mark.asyncio
async def test_create_survey_invalid_age(client: AsyncClient) -> None:
    """Test creating a survey with invalid age returns 422."""
    response = await client.post(
        "/api/v1/surveys",
        json={
            "name": "Тест",
            "age": 150,  # Invalid: must be 18-80
            "activity_level": "Средний",
            "goal": "Улучшение здоровья",
            "workouts_per_week": 3,
            "sleep_hours": 7.5,
            "stress_level": 5,
            "water_liters": 2.0,
            "fastfood_frequency": "Редко",
            "smokes": False,
        },
    )

    assert response.status_code == 422
