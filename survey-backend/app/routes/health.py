from fastapi import APIRouter

from app.database import database
from app.services.algorithm import algorithm_client

router = APIRouter(tags=["health"])


@router.get("/health")
async def health_check() -> dict[str, str | dict[str, bool]]:
    db_ok = await database.check_connection()
    algo_ok = await algorithm_client.check_health()

    status = "ok" if (db_ok and algo_ok) else "degraded"

    return {
        "status": status,
        "checks": {
            "database": db_ok,
            "algorithm_backend": algo_ok,
        },
    }
