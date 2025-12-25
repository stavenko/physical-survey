# Task 2: Survey Backend

## Objective

Create the main API backend that handles survey submissions, stores data in PostgreSQL, and orchestrates calls to the algorithm backend.

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    Survey Backend (Python/FastAPI)               │
│                         :8080                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   POST /api/v1/surveys                                          │
│   ├── Validate survey answers                                   │
│   ├── Call Algorithm Backend → get insights                     │
│   ├── Store answers + insights in PostgreSQL                    │
│   └── Return survey_id + insights                               │
│                                                                 │
│   GET /api/v1/surveys/{id}                                      │
│   └── Retrieve stored survey with insights                      │
│                                                                 │
│   GET /health                                                   │
│   └── Health check (DB + Algorithm Backend connectivity)        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
            │                              │
            ▼                              ▼
┌───────────────────┐          ┌───────────────────┐
│    PostgreSQL     │          │ Algorithm Backend │
│      :5432        │          │      :8081        │
└───────────────────┘          └───────────────────┘
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/v1/surveys` | Submit survey, calculate insights, store and return |
| `GET` | `/api/v1/surveys/{id}` | Get stored survey by ID |
| `GET` | `/health` | Health check endpoint |

## Database Schema

```sql
-- Survey answers (input)
CREATE TABLE surveys (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    name VARCHAR(255) NOT NULL,
    age INTEGER NOT NULL,
    activity_level VARCHAR(50) NOT NULL,
    goal VARCHAR(50) NOT NULL,
    workouts_per_week INTEGER NOT NULL,
    sleep_hours DECIMAL(3,1) NOT NULL,
    stress_level INTEGER NOT NULL,
    water_liters DECIMAL(3,1) NOT NULL,
    fastfood_frequency VARCHAR(50) NOT NULL,
    smokes BOOLEAN NOT NULL
);

-- Calculated insights (output)
CREATE TABLE insights (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    survey_id UUID NOT NULL REFERENCES surveys(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Structured data
    user_info JSONB NOT NULL,           -- {name, age, goal}
    gauges JSONB NOT NULL,              -- health_index, activity_score, etc.
    scores JSONB NOT NULL,              -- activity, sleep, stress, etc.
    radar JSONB NOT NULL,               -- [{key, label, value}, ...]
    charts JSONB NOT NULL,              -- dimensions, good_vs_needs_work, etc.
    insight JSONB NOT NULL,             -- summary_text, strengths, improvement_areas
    recommendations JSONB NOT NULL,     -- {top_3, all}
    flags JSONB NOT NULL,               -- risk_flags, data_quality, alerts

    -- Metadata
    version VARCHAR(50) NOT NULL,       -- "insights.v2"

    UNIQUE(survey_id)
);

CREATE INDEX idx_surveys_created_at ON surveys(created_at DESC);
CREATE INDEX idx_insights_survey_id ON insights(survey_id);
```

## Implementation Script

> **Status:** `[ ] Not approved`

---

## Phase 1: Core Implementation

> Working API without tests

### Step 1.1: Initialize Python project

- [ ] Create `survey-backend/` directory
- [ ] Create `pyproject.toml` with dependencies and mypy config
- [ ] Dependencies: FastAPI, uvicorn, asyncpg, pydantic, httpx
- [ ] Dev dependencies: mypy

**pyproject.toml** (type safety configuration):

```toml
[project]
name = "survey-backend"
version = "0.1.0"
requires-python = ">=3.12"
dependencies = [
    "fastapi>=0.115.0",
    "uvicorn>=0.32.0",
    "asyncpg>=0.30.0",
    "pydantic>=2.10.0",
    "pydantic-settings>=2.6.0",
    "httpx>=0.28.0",
]

[project.optional-dependencies]
dev = [
    "mypy>=1.13.0",
    "pytest>=8.3.0",
    "pytest-asyncio>=0.24.0",
    "respx>=0.22.0",
]

[tool.mypy]
python_version = "3.12"
strict = true
warn_return_any = true
warn_unused_ignores = true
ignore_missing_imports = true  # Third-party libs without stubs

[[tool.mypy.overrides]]
module = "app.*"
disallow_untyped_defs = true
disallow_any_generics = true
disallow_incomplete_defs = true
check_untyped_defs = true
no_implicit_optional = true
warn_redundant_casts = true
warn_unreachable = true
strict_equality = true
```

### Step 1.2: Create project structure

```
survey-backend/
├── app/
│   ├── __init__.py
│   ├── main.py           # FastAPI app
│   ├── config.py         # Environment config (pydantic-settings)
│   ├── database.py       # DB connection (asyncpg)
│   ├── models.py         # Pydantic models (fully typed)
│   ├── routes/
│   │   ├── __init__.py
│   │   ├── surveys.py    # Survey endpoints
│   │   └── health.py     # Health endpoint
│   └── services/
│       ├── __init__.py
│       ├── algorithm.py  # Algorithm backend client (httpx)
│       └── survey.py     # Survey business logic
├── migrations/
│   └── 001_init.sql
├── pyproject.toml
└── Dockerfile
```

### Step 1.3: Implement database layer

- [ ] Create async database connection pool
- [ ] Implement survey repository (create, get by id)

### Step 1.4: Implement algorithm client

- [ ] HTTP client to call algorithm backend
- [ ] Timeout handling
- [ ] Map request/response models

### Step 1.5: Implement API endpoints

- [ ] `POST /api/v1/surveys`
  - Validate input
  - Call algorithm backend
  - Store in database
  - Return response with survey_id and insights
- [ ] `GET /api/v1/surveys/{id}`
  - Fetch from database
  - Return survey with insights
- [ ] `GET /health`
  - Check database connectivity
  - Check algorithm backend connectivity

### Step 1.6: Migrations

- [ ] Create `migrations/001_init.sql` (both tables in one file)

### Step 1.7: Dockerfile

- [ ] Python slim image
- [ ] Install dependencies
- [ ] Run with uvicorn

### Phase 1 Success Criteria

- [ ] `pip install -e .` works
- [ ] Server starts with `uvicorn app.main:app`
- [ ] All endpoints respond correctly (manual test)
- [ ] Data persists in PostgreSQL

---

## Phase 2: Quality Assurance

> Tests + type safety verification

### Step 2.1: Test infrastructure

- [ ] Create `docker-compose.test.yml` (ephemeral test DB)
- [ ] Create `tests/conftest.py` with fixtures

### Step 2.2: Integration tests

Create `tests/test_surveys.py` with two tests:

**Test 1: Valid survey returns 200 with survey + insights**

```python
@pytest.mark.asyncio
@respx.mock
async def test_create_survey_valid(client: AsyncClient) -> None:
    # Mock algorithm backend response
    respx.post("http://algorithm-backend:8081/api/v1/calculate").mock(
        return_value=httpx.Response(200, json={
            "user": {"name": "Тест", "age": 30, "goal": "Улучшение здоровья"},
            "gauges": {"health_index": 75, "activity_score": 80, ...},
            "scores": {...},
            "radar": [...],
            "charts": {...},
            "insight": {...},
            "recommendations": {"top_3": [...], "all": [...]},
            "flags": {...},
            "debug": {...},
            "generated_at": "2024-01-01T12:00:00Z",
            "version": "insights.v2"
        })
    )

    response = await client.post("/api/v1/surveys", json={
        "name": "Тест",
        "age": 30,
        "activity_level": "Средний",
        "goal": "Улучшение здоровья",
        "workouts_per_week": 3,
        "sleep_hours": 7.5,
        "stress_level": 5,
        "water_liters": 2.0,
        "fastfood_frequency": "Редко",
        "smokes": False
    })

    assert response.status_code == 200
    data = response.json()
    assert "survey" in data
    assert "insights" in data
    assert data["insights"]["version"] == "insights.v2"
```

**Test 2: Invalid input returns 422**

```python
@pytest.mark.asyncio
async def test_create_survey_invalid_age(client: AsyncClient) -> None:
    response = await client.post("/api/v1/surveys", json={
        "name": "Тест",
        "age": 150,  # Invalid: must be 18-80
        "activity_level": "Средний",
        "goal": "Улучшение здоровья",
        "workouts_per_week": 3,
        "sleep_hours": 7.5,
        "stress_level": 5,
        "water_liters": 2.0,
        "fastfood_frequency": "Редко",
        "smokes": False
    })

    assert response.status_code == 422
```

- [ ] Create `tests/test_surveys.py` with both tests
- [ ] Run `pytest` — both tests must pass

### Step 2.3: Type safety verification

- [ ] Run `mypy app --strict`
- [ ] Fix any type errors
- [ ] Ensure 0 warnings

### Phase 2 Success Criteria

- [ ] `mypy app --strict` passes with 0 errors/warnings
- [ ] `pytest` — both integration tests pass

**docker-compose.test.yml** (ephemeral DB, no volumes):

```yaml
services:
  test-db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: test
      POSTGRES_PASSWORD: test
      POSTGRES_DB: test_surveys
    ports:
      - "5433:5432"
    # No volumes - data lost when container stops
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U test -d test_surveys"]
      interval: 2s
      timeout: 5s
      retries: 5
```

**Run tests:**

```bash
# Start test DB
docker compose -f docker-compose.test.yml up -d --wait

# Run tests
DATABASE_URL="postgresql://test:test@localhost:5433/test_surveys" pytest

# Stop and remove (data gone)
docker compose -f docker-compose.test.yml down
```

## Testing Instructions

```bash
# 1. Start test database (ephemeral, no volumes)
docker compose -f docker-compose.test.yml up -d --wait

# 2. Install dev dependencies
pip install -e ".[dev]"

# 3. Run migrations on test DB
DATABASE_URL="postgresql://test:test@localhost:5433/test_surveys" \
  psql -f migrations/001_init.sql

# 4. Run type checker
mypy app --strict

# 5. Run integration tests
DATABASE_URL="postgresql://test:test@localhost:5433/test_surveys" \
  pytest -v

# 6. Cleanup (removes container and all data)
docker compose -f docker-compose.test.yml down
```

**Expected output:**
```
$ mypy app --strict
Success: no issues found in X source files

$ pytest -v
tests/test_surveys.py::test_create_survey_valid PASSED
tests/test_surveys.py::test_create_survey_invalid_age PASSED
========================= 2 passed =========================
```

## Final Success Criteria (Both Phases)

**Phase 1:**
- [ ] `pip install -e .` works
- [ ] Server starts with `uvicorn app.main:app`
- [ ] All endpoints respond correctly
- [ ] Data persists in PostgreSQL
- [ ] Algorithm backend integration works
- [ ] Validation errors return 422 with details
- [ ] Docker image builds successfully

**Phase 2:**
- [ ] `mypy app --strict` passes with 0 errors/warnings
- [ ] `pytest` — both integration tests pass

## Type Safety Verification

```bash
# Must pass with NO errors or warnings
mypy app --strict

# Expected output:
# Success: no issues found in X source files
```

## API Request/Response

**POST /api/v1/surveys**

Request:
```json
{
  "name": "Иван",
  "age": 30,
  "activity_level": "Средний",
  "goal": "Улучшение здоровья",
  "workouts_per_week": 3,
  "sleep_hours": 7.5,
  "stress_level": 5,
  "water_liters": 2.0,
  "fastfood_frequency": "Редко",
  "smokes": false
}
```

Response:
```json
{
  "survey": {
    "id": "uuid",
    "created_at": "2024-01-01T12:00:00Z",
    "name": "Иван",
    "age": 30,
    "activity_level": "Средний",
    "goal": "Улучшение здоровья",
    "workouts_per_week": 3,
    "sleep_hours": 7.5,
    "stress_level": 5,
    "water_liters": 2.0,
    "fastfood_frequency": "Редко",
    "smokes": false
  },
  "insights": {
    "id": "uuid",
    "survey_id": "uuid",
    "created_at": "2024-01-01T12:00:00Z",
    "user_info": { "name": "Иван", "age": 30, "goal": "Улучшение здоровья" },
    "gauges": { "health_index": 75, "activity_score": 82, ... },
    "scores": { "activity": 80, "sleep": 75, ... },
    "radar": [ { "key": "activity", "label": "Активность", "value": 80 }, ... ],
    "charts": { "dimensions": [...], "good_vs_needs_work": {...}, ... },
    "insight": { "summary_text": "...", "strengths": [...], ... },
    "recommendations": { "top_3": [...], "all": [...] },
    "flags": { "risk_flags": [...], "alerts": [...], ... },
    "version": "insights.v2"
  }
}
```

**GET /api/v1/surveys/{id}**

Response: Same structure as POST response

## Dependencies

- Depends on: Task 0 (Docker setup), Task 1 (Algorithm backend)
- Blocks: Task 3 (Frontend calls this API)
