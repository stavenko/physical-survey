import httpx

from app.config import settings
from app.models import AlgorithmResponse, SurveyCreate


class AlgorithmClient:
    def __init__(self, base_url: str | None = None, timeout: float = 30.0) -> None:
        self._base_url = base_url or settings.algorithm_backend_url
        self._timeout = timeout

    async def calculate_insights(self, survey: SurveyCreate) -> AlgorithmResponse:
        payload = {
            "name": survey.name,
            "age": survey.age,
            "activity_level": survey.activity_level.value,
            "goal": survey.goal.value,
            "workouts_per_week": survey.workouts_per_week,
            "sleep_hours": survey.sleep_hours,
            "stress_level": survey.stress_level,
            "water_liters": survey.water_liters,
            "fastfood_frequency": survey.fastfood_frequency.value,
            "smokes": survey.smokes,
        }

        async with httpx.AsyncClient(timeout=self._timeout) as client:
            response = await client.post(
                f"{self._base_url}/api/v1/calculate",
                json=payload,
            )
            response.raise_for_status()
            return AlgorithmResponse.model_validate(response.json())

    async def check_health(self) -> bool:
        try:
            async with httpx.AsyncClient(timeout=5.0) as client:
                response = await client.get(f"{self._base_url}/health")
                return response.status_code == 200
        except Exception:
            return False


algorithm_client = AlgorithmClient()
