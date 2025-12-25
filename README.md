# Physical Health Survey

A web application for collecting health survey data and providing personalized insights with visualizations.

## Architecture

```
┌─────────────┐     ┌──────────────────┐     ┌────────────────────┐
│   Frontend  │────▶│  Survey Backend  │────▶│ Algorithm Backend  │
│   (React)   │     │    (FastAPI)     │     │       (Go)         │
└─────────────┘     └────────┬─────────┘     └────────────────────┘
                             │
                    ┌────────▼─────────┐
                    │    PostgreSQL    │
                    └──────────────────┘
```

### Components

| Service | Technology | Port | Description |
|---------|------------|------|-------------|
| Frontend | React + TypeScript + Vite | 3000 | Survey wizard and results dashboard |
| Survey Backend | Python + FastAPI | 8080 | REST API, data persistence |
| Algorithm Backend | Go | 8081 | Health metrics calculation |
| PostgreSQL | PostgreSQL 18 | 5432 | Data storage |

## Quick Start

### Using Docker Compose (Recommended)

```bash
# Start all services
docker compose up -d

# View logs
docker compose logs -f

# Stop services
docker compose down
```

Open http://localhost:3000 in your browser.

### Local Development

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at http://localhost:5173 with proxy to backend.

**Survey Backend:**
```bash
cd survey-backend
python -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"
uvicorn app.main:app --reload --port 8080
```

**Algorithm Backend:**
```bash
cd algorithm-backend
go run .
```

## API Endpoints

### Survey Backend (port 8080)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/surveys` | Submit survey and get insights |
| GET | `/api/v1/surveys/{id}` | Get survey results by ID |
| GET | `/health` | Health check |

### Algorithm Backend (port 8081)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/calculate` | Calculate health metrics |
| GET | `/health` | Health check |

## Features

- 10-step health survey wizard with animations
- Real-time form validation
- Personalized health insights
- Interactive charts (ECharts):
  - Gauge cards for key metrics
  - Radar chart for health profile
  - Progress bars for dimensions
  - Donut chart for overall balance
- Strengths and improvement areas
- Actionable recommendations

## Scripts

```bash
# Reset database (removes all data)
./scripts/reset-db.sh
```

## Project Structure

```
physical-test/
├── frontend/                # React frontend
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/          # Page components
│   │   └── api/            # API client
│   └── Dockerfile
├── survey-backend/          # FastAPI backend
│   ├── app/
│   │   ├── main.py         # App entry point
│   │   ├── models.py       # Pydantic models
│   │   └── routes/         # API routes
│   ├── migrations/         # SQL migrations
│   └── Dockerfile
├── algorithm-backend/       # Go calculation service
│   ├── main.go
│   └── Dockerfile
├── docker-compose.yml
└── scripts/
    └── reset-db.sh
```

## License

Private
