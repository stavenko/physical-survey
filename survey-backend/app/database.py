from __future__ import annotations

import json
from contextlib import asynccontextmanager
from typing import TYPE_CHECKING, Any, AsyncGenerator
from uuid import UUID

import asyncpg

if TYPE_CHECKING:
    from asyncpg import Pool, Record

from app.config import settings
from app.models import InsightsRecord, Survey


async def _init_connection(conn: asyncpg.Connection[Any]) -> None:
    """Initialize connection with JSONB codec."""
    await conn.set_type_codec(
        "jsonb",
        encoder=json.dumps,
        decoder=json.loads,
        schema="pg_catalog",
    )


class Database:
    def __init__(self) -> None:
        self._pool: Pool[Record] | None = None

    async def connect(self) -> None:
        self._pool = await asyncpg.create_pool(
            settings.database_url,
            min_size=2,
            max_size=10,
            init=_init_connection,
        )

    async def disconnect(self) -> None:
        if self._pool:
            await self._pool.close()

    @property
    def pool(self) -> Pool[Record]:
        if self._pool is None:
            raise RuntimeError("Database not connected")
        return self._pool

    async def create_survey(
        self,
        name: str,
        age: int,
        activity_level: str,
        goal: str,
        workouts_per_week: int,
        sleep_hours: float,
        stress_level: int,
        water_liters: float,
        fastfood_frequency: str,
        smokes: bool,
    ) -> Survey:
        query = """
            INSERT INTO surveys (
                name, age, activity_level, goal, workouts_per_week,
                sleep_hours, stress_level, water_liters, fastfood_frequency, smokes
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
            RETURNING id, created_at, name, age, activity_level, goal,
                      workouts_per_week, sleep_hours, stress_level,
                      water_liters, fastfood_frequency, smokes
        """
        row = await self.pool.fetchrow(
            query,
            name,
            age,
            activity_level,
            goal,
            workouts_per_week,
            sleep_hours,
            stress_level,
            water_liters,
            fastfood_frequency,
            smokes,
        )
        if row is None:
            raise RuntimeError("Failed to create survey")
        return Survey(**dict(row))

    async def create_insights(
        self,
        survey_id: UUID,
        user_info: dict[str, Any],
        gauges: dict[str, Any],
        scores: dict[str, Any],
        radar: list[dict[str, Any]],
        charts: dict[str, Any],
        insight: dict[str, Any],
        recommendations: dict[str, Any],
        flags: dict[str, Any],
        version: str,
    ) -> InsightsRecord:
        query = """
            INSERT INTO insights (
                survey_id, user_info, gauges, scores, radar,
                charts, insight, recommendations, flags, version
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
            RETURNING id, survey_id, created_at, user_info, gauges, scores,
                      radar, charts, insight, recommendations, flags, version
        """
        row = await self.pool.fetchrow(
            query,
            survey_id,
            user_info,
            gauges,
            scores,
            radar,
            charts,
            insight,
            recommendations,
            flags,
            version,
        )
        if row is None:
            raise RuntimeError("Failed to create insights")
        return self._parse_insights_row(row)

    async def get_survey_by_id(self, survey_id: UUID) -> Survey | None:
        query = """
            SELECT id, created_at, name, age, activity_level, goal,
                   workouts_per_week, sleep_hours, stress_level,
                   water_liters, fastfood_frequency, smokes
            FROM surveys
            WHERE id = $1
        """
        row = await self.pool.fetchrow(query, survey_id)
        if row is None:
            return None
        return Survey(**dict(row))

    async def get_insights_by_survey_id(self, survey_id: UUID) -> InsightsRecord | None:
        query = """
            SELECT id, survey_id, created_at, user_info, gauges, scores,
                   radar, charts, insight, recommendations, flags, version
            FROM insights
            WHERE survey_id = $1
        """
        row = await self.pool.fetchrow(query, survey_id)
        if row is None:
            return None
        return self._parse_insights_row(row)

    def _parse_insights_row(self, row: Record) -> InsightsRecord:
        data = dict(row)
        # asyncpg returns JSONB as Python objects, no need to parse
        return InsightsRecord(
            id=data["id"],
            survey_id=data["survey_id"],
            created_at=data["created_at"],
            user_info=data["user_info"],
            gauges=data["gauges"],
            scores=data["scores"],
            radar=data["radar"],
            charts=data["charts"],
            insight=data["insight"],
            recommendations=data["recommendations"],
            flags=data["flags"],
            version=data["version"],
        )

    async def check_connection(self) -> bool:
        try:
            await self.pool.fetchval("SELECT 1")
            return True
        except Exception:
            return False


database = Database()


@asynccontextmanager
async def get_db() -> AsyncGenerator[Database, None]:
    yield database
