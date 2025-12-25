from uuid import UUID

from fastapi import APIRouter, HTTPException

from app.models import SurveyCreate, SurveyResponse
from app.services.survey import create_survey_with_insights, get_survey_with_insights

router = APIRouter(prefix="/api/v1/surveys", tags=["surveys"])


@router.post("", response_model=SurveyResponse)
async def create_survey(data: SurveyCreate) -> SurveyResponse:
    return await create_survey_with_insights(data)


@router.get("/{survey_id}", response_model=SurveyResponse)
async def get_survey(survey_id: UUID) -> SurveyResponse:
    result = await get_survey_with_insights(survey_id)
    if result is None:
        raise HTTPException(status_code=404, detail="Survey not found")
    return result
