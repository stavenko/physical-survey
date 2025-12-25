# Task 3: Survey Frontend

## Objective

Create a modern, responsive web application with three screens: Landing, Survey, and Results Dashboard with rich data visualizations.

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    Frontend (React + Vite)                       │
│                    Served via nginx :3000                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ┌─────────────┐    ┌─────────────┐    ┌─────────────────────┐ │
│   │   Landing   │───▶│   Survey    │───▶│   Results Dashboard │ │
│   │    Page     │    │    Page     │    │       Page          │ │
│   │     /       │    │   /survey   │    │   /results/:id      │ │
│   └─────────────┘    └─────────────┘    └─────────────────────┘ │
│                                                                 │
│   UI Library: Tailwind CSS / shadcn/ui                          │
│   Charts: Recharts                                              │
│   State: React Query / useState                                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                           │
                           ▼
              ┌───────────────────────┐
              │   Survey Backend      │
              │   /api/v1/surveys     │
              └───────────────────────┘
```

## Screens

### 1. Landing Page (`/`)

```
┌─────────────────────────────────────────────────────────────────┐
│                         Header                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│                    Hero Section                                 │
│         "Узнайте свой индекс здоровья"                         │
│         Subtitle describing the survey                          │
│                                                                 │
│              [ Начать опрос → ]                                 │
│                                                                 │
│                                                                 │
│                   Features / Benefits                           │
│         ┌─────────┐  ┌─────────┐  ┌─────────┐                  │
│         │ Быстро  │  │ Точно   │  │ Бесплатно│                  │
│         │ 2 мин   │  │ Алгоритм│  │          │                  │
│         └─────────┘  └─────────┘  └─────────┘                  │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                         Footer                                   │
└─────────────────────────────────────────────────────────────────┘
```

### 2. Survey Page (`/survey`)

```
┌─────────────────────────────────────────────────────────────────┐
│  ← Назад                              Progress: ████████░░ 80%  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│                    Question Card                                │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                                                           │  │
│  │   Вопрос 3 из 10                                         │  │
│  │                                                           │  │
│  │   Какой у вас уровень физической активности?             │  │
│  │                                                           │  │
│  │   ○ Низкий                                               │  │
│  │   ● Средний                                              │  │
│  │   ○ Высокий                                              │  │
│  │   ○ Очень высокий                                        │  │
│  │                                                           │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│        [ ← Назад ]                    [ Далее → ]              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Questions (10 total):**

| # | Field | Type | Validation |
|---|-------|------|------------|
| 1 | name | text | required |
| 2 | age | number | 18-80 |
| 3 | activity_level | select | 4 options |
| 4 | goal | select | 4 options |
| 5 | workouts_per_week | number | 0-7 |
| 6 | sleep_hours | number | 4-12 |
| 7 | stress_level | slider | 1-10 |
| 8 | water_liters | number | 0-5 |
| 9 | fastfood_frequency | select | 5 options |
| 10 | smokes | boolean | yes/no |

### 3. Results Dashboard (`/results/:id`)

```
┌─────────────────────────────────────────────────────────────────┐
│                         Header                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   Привет, Иван! 👋                                              │
│   Ваш персональный отчёт готов                                 │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│   Key Metrics (Gauge Cards)                                     │
│   ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐  │
│   │  Здоровье  │ │ Активность │ │Восстановл. │ │  Баланс    │  │
│   │    ◐ 75    │ │    ◐ 82    │ │    ◐ 68    │ │    ◐ 71    │  │
│   │   /100     │ │   /100     │ │   /100     │ │   /100     │  │
│   └────────────┘ └────────────┘ └────────────┘ └────────────┘  │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│   Radar Chart                    │   Dimension Bars             │
│   ┌────────────────────────┐     │   ┌──────────────────────┐   │
│   │      Активность        │     │   │ Активность  ████████ │   │
│   │         ╱╲             │     │   │ Сон         ██████   │   │
│   │    NEAT╱  ╲Сон         │     │   │ Стресс      █████    │   │
│   │       ╱    ╲           │     │   │ Вода        ███████  │   │
│   │      ╱ ◆◆◆◆ ╲          │     │   │ Питание     ██████   │   │
│   │ Привычки────Стресс     │     │   │ Привычки    ████████ │   │
│   │       ╲    ╱           │     │   └──────────────────────┘   │
│   │        ╲  ╱            │     │                              │
│   │      Питание           │     │   Good vs Needs Work (Donut) │
│   └────────────────────────┘     │   ┌──────────────────────┐   │
│                                  │   │      ◕ 72%           │   │
│                                  │   │    Хорошо            │   │
│                                  │   └──────────────────────┘   │
├─────────────────────────────────────────────────────────────────┤
│   Personal Insight                                              │
│   ┌───────────────────────────────────────────────────────────┐ │
│   │ 🏷️ Стабильный прогрессор                                  │ │
│   │                                                           │ │
│   │ Привет, Иван! Индекс здоровья — 75/100...                │ │
│   │                                                           │ │
│   │ ✅ Сильные стороны:                                       │ │
│   │    • Сон близок к оптимальному                           │ │
│   │    • Хорошая активность                                  │ │
│   │                                                           │ │
│   │ 🎯 Зоны роста:                                            │ │
│   │    • Снизьте стресс                                      │ │
│   │    • Увеличьте потребление воды                          │ │
│   └───────────────────────────────────────────────────────────┘ │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│   Top 3 Recommendations                                         │
│   ┌───────────────────────────────────────────────────────────┐ │
│   │ 1. Улучшить сон (первый рычаг)                           │ │
│   │    Сон 68/100 — он сильнее всего влияет на...            │ │
│   │    → План на 7 дней: фиксированный подъём...             │ │
│   │                                                           │ │
│   │ 2. Протокол снижения стресса                             │ │
│   │    ...                                                    │ │
│   └───────────────────────────────────────────────────────────┘ │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│   Alerts (if any)                                               │
│   ┌───────────────────────────────────────────────────────────┐ │
│   │ ⚠️ Высокий стресс                                         │ │
│   │    Паузы/прогулки/дыхание по 5 минут...                  │ │
│   └───────────────────────────────────────────────────────────┘ │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                         CTA Section                             │
│   ┌───────────────────────────────────────────────────────────┐ │
│   │         Мы поможем вам улучшить свои результаты          │ │
│   │                                                           │ │
│   │              [ Получить персональный план ]              │ │
│   └───────────────────────────────────────────────────────────┘ │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                         Footer                                   │
└─────────────────────────────────────────────────────────────────┘
```

## Implementation Script

> **Status:** `[ ] Not approved`

### Step 1: Initialize project

- [ ] Create `frontend/` directory
- [ ] Initialize Vite + React + TypeScript
- [ ] Install dependencies:
  - tailwindcss
  - @tanstack/react-query
  - react-router-dom
  - recharts
  - lucide-react (icons)
  - clsx / tailwind-merge

### Step 2: Set up project structure

```
frontend/
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css           # Tailwind imports
│   ├── components/
│   │   ├── ui/             # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Progress.tsx
│   │   │   ├── RadioGroup.tsx
│   │   │   ├── Slider.tsx
│   │   │   └── Gauge.tsx
│   │   ├── charts/
│   │   │   ├── RadarChart.tsx
│   │   │   ├── BarChart.tsx
│   │   │   ├── DonutChart.tsx
│   │   │   └── GaugeCard.tsx
│   │   ├── survey/
│   │   │   ├── SurveyForm.tsx
│   │   │   └── QuestionCard.tsx
│   │   └── dashboard/
│   │       ├── MetricsGrid.tsx
│   │       ├── InsightCard.tsx
│   │       ├── RecommendationList.tsx
│   │       └── AlertsSection.tsx
│   ├── pages/
│   │   ├── Landing.tsx
│   │   ├── Survey.tsx
│   │   └── Results.tsx
│   ├── api/
│   │   └── surveys.ts      # API client
│   ├── types/
│   │   └── survey.ts       # TypeScript types
│   └── lib/
│       └── utils.ts        # Helper functions
├── tailwind.config.js
├── vite.config.ts
├── package.json
└── Dockerfile
```

### Step 3: Create UI components

- [ ] Button, Card, Input, Progress bar
- [ ] RadioGroup for single-select questions
- [ ] Slider for stress level
- [ ] Gauge component (semi-circular meter)

### Step 4: Create Landing page

- [ ] Hero section with CTA
- [ ] Features section
- [ ] Responsive design

### Step 5: Create Survey page

- [ ] Multi-step form with 10 questions
- [ ] Progress indicator
- [ ] Input validation
- [ ] Navigation (back/next)
- [ ] Submit handling → redirect to results

### Step 6: Create Results Dashboard

- [ ] Fetch data from API
- [ ] Loading state
- [ ] Key metrics grid with gauges
- [ ] Radar chart
- [ ] Dimension bar chart
- [ ] Good vs Needs Work donut
- [ ] Personal insight section
- [ ] Recommendations list
- [ ] Alerts section
- [ ] CTA section

### Step 7: API integration

- [ ] Create API client
- [ ] POST /api/v1/surveys
- [ ] GET /api/v1/surveys/{id}
- [ ] Error handling

### Step 8: Styling & animations

- [ ] Color coding (green/yellow/red)
- [ ] Smooth transitions
- [ ] Responsive breakpoints

### Step 9: Dockerfile & nginx

- [ ] Multi-stage build
- [ ] nginx.conf for SPA routing
- [ ] Proxy /api/* to backend

## Success Criteria

- [ ] All 3 pages render correctly
- [ ] Survey form validates and submits
- [ ] Results dashboard displays all insights data
- [ ] Charts render correctly
- [ ] Responsive on mobile/tablet/desktop
- [ ] Smooth animations
- [ ] Docker build works

## Color Scheme

| Score Range | Color | Usage |
|-------------|-------|-------|
| 0-40 | Red (#EF4444) | Poor metrics |
| 41-70 | Yellow (#F59E0B) | Moderate metrics |
| 71-100 | Green (#22C55E) | Good metrics |

## Dependencies

- Depends on: Task 0 (Docker), Task 2 (API endpoints)
- Blocks: None (final deliverable)
