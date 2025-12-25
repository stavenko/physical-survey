# Task 0: DevOps

## Objective

Set up the containerized infrastructure for the health survey application using Docker Compose.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                     docker-compose.yml                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────────┐  │
│  │   Frontend   │    │   Survey     │    │  Algorithm       │  │
│  │   (nginx)    │───▶│   Backend    │───▶│  Backend (Go)    │  │
│  │   :3000      │    │   :8080      │    │  :8081           │  │
│  └──────────────┘    └──────────────┘    └──────────────────┘  │
│                             │                                   │
│                             ▼                                   │
│                      ┌──────────────┐                          │
│                      │  PostgreSQL  │                          │
│                      │   :5432      │                          │
│                      └──────────────┘                          │
│                             ▲                                   │
│                      ┌──────────────┐                          │
│                      │    Init      │                          │
│                      │  Container   │                          │
│                      │ (migrations) │                          │
│                      └──────────────┘                          │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Components

| Service | Port | Description |
|---------|------|-------------|
| `frontend` | 3000 | Nginx serving built React/Vue app |
| `survey-backend` | 8080 | Main API (Python/FastAPI) - surveys CRUD |
| `algorithm-backend` | 8081 | Go service running the insights algorithm |
| `postgres` | 5432 | PostgreSQL database |
| `migrations` | - | Init container running DB migrations |

## Requirements

1. Single command launch: `docker compose up`
2. Application accessible at `http://localhost:3000`
3. Environment variables via `.env` file
4. Health checks for service dependencies
5. Proper container ordering (migrations before backends)

## Implementation Script

> **Status:** `[ ] Not approved`

### Step 1: Create docker-compose.yml

- [ ] Define all 5 services
- [ ] Configure networks (internal network for backend communication)
- [ ] Configure volumes (postgres data persistence)
- [ ] Set up environment variables
- [ ] Configure health checks
- [ ] Set up service dependencies

### Step 2: Create .env.example

- [ ] Database credentials
- [ ] Service URLs
- [ ] Port configurations

### Step 3: Create Dockerfiles

- [ ] `frontend/Dockerfile` - Multi-stage build (build + nginx)
- [ ] `survey-backend/Dockerfile` - Python application
- [ ] `algorithm-backend/Dockerfile` - Go application

### Step 4: Create nginx.conf

- [ ] Serve static files
- [ ] Proxy API requests to survey-backend

### Step 5: Documentation

- [ ] README.md with launch instructions
- [ ] Architecture description

## Success Criteria

- [ ] `docker compose up` builds and starts all services
- [ ] Frontend accessible at `http://localhost:3000`
- [ ] API accessible at `http://localhost:3000/api/*`
- [ ] Migrations run before backend starts
- [ ] Database data persists between restarts

## Files to Create

```
/
├── docker-compose.yml
├── .env.example
├── frontend/
│   └── Dockerfile
├── survey-backend/
│   └── Dockerfile
├── algorithm-backend/
│   └── Dockerfile
└── nginx/
    └── nginx.conf
```

## Dependencies

- Depends on: None (first task)
- Blocks: Tasks 1, 2, 3 (they need container definitions)
