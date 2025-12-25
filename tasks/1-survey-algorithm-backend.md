# Task 1: Survey Algorithm Backend

## Objective

Create a Go microservice that wraps the proprietary health insights algorithm and exposes it via HTTP API.

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    Algorithm Backend (Go)                        │
│                         :8081                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   POST /api/v1/calculate                                        │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │  Input: Answers (JSON)                                  │   │
│   │  ─────────────────────────────────────────────────────  │   │
│   │  {                                                      │   │
│   │    "name": "string",                                    │   │
│   │    "age": 18-80,                                        │   │
│   │    "activity_level": "Низкий|Средний|Высокий|...",     │   │
│   │    "goal": "Похудение|Набор массы|...",                │   │
│   │    "workouts_per_week": 0-7,                           │   │
│   │    "sleep_hours": 4.0-12.0,                            │   │
│   │    "stress_level": 1-10,                               │   │
│   │    "water_liters": 0.0-5.0,                            │   │
│   │    "fastfood_frequency": "Никогда|Редко|...",          │   │
│   │    "smokes": boolean                                    │   │
│   │  }                                                      │   │
│   └─────────────────────────────────────────────────────────┘   │
│                           │                                     │
│                           ▼                                     │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │            GenerateInsights(answers)                    │   │
│   │            (proprietary algorithm)                      │   │
│   └─────────────────────────────────────────────────────────┘   │
│                           │                                     │
│                           ▼                                     │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │  Output: Summary (JSON)                                 │   │
│   │  ─────────────────────────────────────────────────────  │   │
│   │  {                                                      │   │
│   │    "user": {...},                                       │   │
│   │    "gauges": {...},                                     │   │
│   │    "scores": {...},                                     │   │
│   │    "radar": [...],                                      │   │
│   │    "charts": {...},                                     │   │
│   │    "insight": {...},                                    │   │
│   │    "recommendations": {...},                            │   │
│   │    "flags": {...},                                      │   │
│   │    ...                                                  │   │
│   │  }                                                      │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   GET /health                                                   │
│   └── Returns service health status                             │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/v1/calculate` | Calculate health insights from survey answers |
| `GET` | `/health` | Health check endpoint |

## Implementation Script

> **Status:** `[ ] Not approved`

### Step 1: Initialize Go module

- [ ] Create `algorithm-backend/` directory
- [ ] Initialize Go module: `go mod init algorithm-backend`
- [ ] Create project structure

### Step 2: Extract algorithm code (AS-IS, no modifications)

**CRITICAL:** The algorithm must be extracted verbatim from `survey_task.md` to avoid translation errors.

Use this script to extract the Go code:

```bash
#!/bin/bash
# extract-algorithm.sh
# Extracts Go code block from survey_task.md AS-IS

set -euo pipefail

SOURCE_FILE="survey_task.md"
OUTPUT_FILE="algorithm-backend/internal/insights/insights.go"

mkdir -p "$(dirname "$OUTPUT_FILE")"

# Extract content between ```go and ``` markers
sed -n '/^```go$/,/^```$/p' "$SOURCE_FILE" | sed '1d;$d' > "$OUTPUT_FILE"

echo "Extracted $(wc -l < "$OUTPUT_FILE") lines to $OUTPUT_FILE"
```

- [ ] Run `./extract-algorithm.sh` from project root
- [ ] Verify extracted file matches source exactly
- [ ] Run `go build` to confirm code compiles

### Step 3: Create HTTP server

- [ ] Create `cmd/server/main.go`
- [ ] Set up HTTP router (standard library or chi/gin)
- [ ] Implement `/api/v1/calculate` endpoint
- [ ] Implement `/health` endpoint
- [ ] Add request validation
- [ ] Add proper error responses

### Step 4: Configuration

- [ ] Environment variable for port (default: 8081)
- [ ] Graceful shutdown handling

### Step 5: Dockerfile

- [ ] Multi-stage build (build + scratch/alpine)
- [ ] Minimal final image

### Step 6: Tests (httptest.NewServer)

Create `cmd/server/main_test.go` with two tests:

**Test 1: Valid request returns 200 with correct structure**

```go
func TestCalculate_ValidInput(t *testing.T) {
    server := httptest.NewServer(NewRouter())
    defer server.Close()

    payload := `{
        "name": "Тест",
        "age": 30,
        "activity_level": "Средний",
        "goal": "Улучшение здоровья",
        "workouts_per_week": 3,
        "sleep_hours": 7.5,
        "stress_level": 5,
        "water_liters": 2.0,
        "fastfood_frequency": "Редко",
        "smokes": false
    }`

    resp, err := http.Post(
        server.URL+"/api/v1/calculate",
        "application/json",
        strings.NewReader(payload),
    )
    if err != nil {
        t.Fatal(err)
    }
    defer resp.Body.Close()

    if resp.StatusCode != http.StatusOK {
        t.Fatalf("expected 200, got %d", resp.StatusCode)
    }

    var result map[string]any
    if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
        t.Fatal(err)
    }

    // Verify required top-level fields exist
    requiredFields := []string{"user", "gauges", "scores", "radar", "charts", "insight", "recommendations", "version"}
    for _, field := range requiredFields {
        if _, ok := result[field]; !ok {
            t.Errorf("missing required field: %s", field)
        }
    }

    // Verify version
    if result["version"] != "insights.v2" {
        t.Errorf("expected version insights.v2, got %v", result["version"])
    }
}
```

**Test 2: Invalid input returns 400 with error message**

```go
func TestCalculate_InvalidAge(t *testing.T) {
    server := httptest.NewServer(NewRouter())
    defer server.Close()

    payload := `{
        "name": "Тест",
        "age": 150,
        "activity_level": "Средний",
        "goal": "Улучшение здоровья",
        "workouts_per_week": 3,
        "sleep_hours": 7.5,
        "stress_level": 5,
        "water_liters": 2.0,
        "fastfood_frequency": "Редко",
        "smokes": false
    }`

    resp, err := http.Post(
        server.URL+"/api/v1/calculate",
        "application/json",
        strings.NewReader(payload),
    )
    if err != nil {
        t.Fatal(err)
    }
    defer resp.Body.Close()

    if resp.StatusCode != http.StatusBadRequest {
        t.Fatalf("expected 400, got %d", resp.StatusCode)
    }

    var result map[string]any
    if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
        t.Fatal(err)
    }

    if _, ok := result["error"]; !ok {
        t.Error("expected error field in response")
    }
}
```

- [ ] Create test file with both tests
- [ ] Run `go test ./...` — both tests must pass

## Success Criteria

- [ ] `go build` compiles without errors
- [ ] `go test ./...` — both tests pass
- [ ] `POST /api/v1/calculate` returns correct Summary JSON
- [ ] Validation errors return 400 with descriptive message
- [ ] Service starts on configured port
- [ ] Docker image builds successfully

## Files to Create

```
extract-algorithm.sh          # Script to extract Go code from survey_task.md
algorithm-backend/
├── cmd/
│   └── server/
│       ├── main.go
│       └── main_test.go   # Two tests: valid input, invalid age
├── internal/
│   └── insights/
│       └── insights.go    # Algorithm code (extracted AS-IS, ~1150 lines)
├── go.mod
├── go.sum
└── Dockerfile
```

## Verification

After extraction, verify the code was copied correctly:

```bash
# Check line count (should be ~1150 lines)
wc -l algorithm-backend/internal/insights/insights.go

# Check key markers are present
grep -q "package insights" algorithm-backend/internal/insights/insights.go && echo "OK: package"
grep -q "func GenerateInsights" algorithm-backend/internal/insights/insights.go && echo "OK: GenerateInsights"
grep -q 'Version.*"insights.v2"' algorithm-backend/internal/insights/insights.go && echo "OK: version"
```

## Input/Output Examples

**Request:**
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

**Response:** Full `Summary` struct as defined in algorithm (gauges, scores, radar, charts, insights, recommendations, flags, etc.)

## Dependencies

- Depends on: Task 0 (Dockerfile location)
- Blocks: Task 2 (survey-backend calls this service)
