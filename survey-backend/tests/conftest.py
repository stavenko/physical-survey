import os
from collections.abc import AsyncGenerator
from pathlib import Path

import asyncpg
import pytest
from asgi_lifespan import LifespanManager
from httpx import ASGITransport, AsyncClient

# Set test database URL before importing app
os.environ["DATABASE_URL"] = "postgresql://test:test@localhost:5434/test_surveys"

from app.database import database
from app.main import app


@pytest.fixture(scope="session")
async def run_migrations() -> AsyncGenerator[None, None]:
    """Run database migrations once per session."""
    conn = await asyncpg.connect(
        "postgresql://test:test@localhost:5434/test_surveys"
    )

    migrations_path = Path(__file__).parent.parent / "migrations" / "001_init.sql"
    sql = migrations_path.read_text()
    await conn.execute(sql)
    await conn.close()

    yield


@pytest.fixture
async def client(run_migrations: None) -> AsyncGenerator[AsyncClient, None]:
    """Async HTTP client with proper app lifespan handling."""
    async with LifespanManager(app) as manager:
        transport = ASGITransport(app=manager.app)
        async with AsyncClient(transport=transport, base_url="http://test") as ac:
            yield ac


@pytest.fixture
async def clean_tables(client: AsyncClient) -> AsyncGenerator[None, None]:
    """Clean tables after each test. Depends on client to ensure DB is connected."""
    yield
    # Clean up after test (database is still connected via client fixture)
    await database.pool.execute("DELETE FROM insights")
    await database.pool.execute("DELETE FROM surveys")
