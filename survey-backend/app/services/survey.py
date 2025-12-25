from uuid import UUID

from app.database import database
from app.models import AlgorithmResponse, InsightsRecord, Survey, SurveyCreate, SurveyResponse
from app.services.algorithm import algorithm_client


async def create_survey_with_insights(data: SurveyCreate) -> SurveyResponse:
    # 1. Call algorithm backend
    algo_response = await algorithm_client.calculate_insights(data)

    # 2. Create survey record
    survey = await database.create_survey(
        name=data.name,
        age=data.age,
        activity_level=data.activity_level.value,
        goal=data.goal.value,
        workouts_per_week=data.workouts_per_week,
        sleep_hours=data.sleep_hours,
        stress_level=data.stress_level,
        water_liters=data.water_liters,
        fastfood_frequency=data.fastfood_frequency.value,
        smokes=data.smokes,
    )

    # 3. Create insights record
    insights = await database.create_insights(
        survey_id=survey.id,
        user_info=algo_response.user.model_dump(),
        gauges=algo_response.gauges.model_dump(),
        scores=algo_response.scores.model_dump(),
        radar=[r.model_dump() for r in algo_response.radar],
        charts=algo_response.charts.model_dump(),
        insight=algo_response.insight.model_dump(),
        recommendations=algo_response.recommendations.model_dump(),
        flags=algo_response.flags.model_dump(),
        version=algo_response.version,
    )

    return SurveyResponse(survey=survey, insights=insights)


async def get_survey_with_insights(survey_id: UUID) -> SurveyResponse | None:
    survey = await database.get_survey_by_id(survey_id)
    if survey is None:
        return None

    insights = await database.get_insights_by_survey_id(survey_id)
    if insights is None:
        return None

    return SurveyResponse(survey=survey, insights=insights)
