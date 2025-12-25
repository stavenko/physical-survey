from contextlib import asynccontextmanager
from typing import AsyncGenerator

from fastapi import FastAPI

from app.database import database
from app.routes.health import router as health_router
from app.routes.surveys import router as surveys_router


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    # Startup
    await database.connect()
    yield
    # Shutdown
    await database.disconnect()


app = FastAPI(
    title="Survey Backend",
    description="Health survey API with insights calculation",
    version="0.1.0",
    lifespan=lifespan,
)

app.include_router(surveys_router)
app.include_router(health_router)
