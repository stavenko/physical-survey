# Техническое задание: Веб-приложение для персонализированного опроса

## Контекст

Вам необходимо разработать веб-приложение для проведения онлайн-опроса с последующей визуализацией персонализированных результатов. Алгоритм расчёта результатов будет предоставлен в виде готового проприетарного кода.

**Целевое время выполнения:** до 5 часов

**Результат:** Репозиторий на GitHub/GitLab с работающим приложением, упакованным в Docker, и инструкцией по запуску.

----

## Задача

Необходимо реализовать:

1. **Фронтенд** с тремя основными экранами:
    - Страница лендинга
    - Страница опроса
    - Страница результатов (дашборд с визуализацией)
1. **Бэкенд** для:
    - Сохранения результатов опроса
    - Интеграции с предоставленным алгоритмом расчёта
    - Получения сохранённых результатов

> Сайтом будут пользоваться «холодные лиды», которых в будущем надеемся превратить в клиентов, поэтому стоит сделать упор на визуальную составляющую страницы результатов опроса. Советуем использовать больше инфографики: gauges, шкалы…

----

## Функциональные требования

### 1. Страница опроса

**Структура опросника (10 вопросов):**

1. Имя (текстовое поле)
2. Возраст (число, 18-80)
3. Уровень физической активности (единичный выбор: Низкий / Средний / Высокий / Очень высокий)
4. Цель (единичный выбор: Похудение / Набор массы / Поддержание формы / Улучшение здоровья)
5. Сколько раз в неделю тренируетесь? (число, 0-7)
6. Среднее количество сна в сутки (число, 4-12)
7. Уровень стресса (шкала 1-10)
8. Потребление воды в день, литров (число, 0-5)
9. Как часто едите фастфуд? (выбор: Никогда / Редко / Иногда / Часто / Очень часто)
10. Курите ли вы? (да/нет)

**Требования к UX:**

- Адаптивный дизайн (мобильный / планшет / десктоп)
- Валидация полей перед отправкой
- Индикатор прогресса прохождения опроса
- Приятный, минималистичный интерфейс
- Вопросы разбиты на разделы семантически

### 2. Страница результатов (дашборд)

После отправки опроса пользователь видит персонализированный дашборд с:

**Обязательные элементы:**

1. **Приветственный блок** с именем пользователя
2. **Ключевые метрики** в виде карточек:
    - Индекс здоровья (0-100)
    - Уровень активности (визуальная шкала)
    - Качество восстановления (процент)
    - Баланс образа жизни (оценка)
1. **Персональный инсайт**:
    - Краткий анализ результатов
    - Выделение сильных сторон
    - Зоны для улучшения
    - Все остальные данные, которые предоставляет алгоритм
1. **Визуализация данных:**
    - Приоритет инфографике вместо скучных цифр
    - Можно использовать любую библиотеку (Chart.js, Recharts, D3.js и т.п.)
1. **CTA-блок** (Call To Action) внизу страницы:
    - Заголовок: «Мы поможем вам улучшить свои результаты»
    - Кнопка действия «Получить персональный план». Ничего не делает

**Требования к дизайну:**

- Современный, чистый интерфейс
- Использование цветовой кодировки для метрик (зелёный/жёлтый/красный)
- Плавные анимации появления элементов
- Адаптивность под все устройства

### 3. Бэкенд

Можно использовать любой стек и язык программирования, но приоритетнее — Python.

**Хранение данных:**

- Любая БД на выбор (PostgreSQL, MongoDB, SQLite и т.п.)
- Минимальная схема: ID, timestamp, ответы опроса, рассчитанные метрики

----

## Технические требования

### Обязательно:

1. **Docker:**
    - Приложение должно запускаться через `docker compose up`. Никакой дополнительной настройки
    - Все зависимости (БД, бэкенд, фронтенд) в контейнерах
1. **Стек технологий:**
    - Любой современный фреймворк на выбор (Next.js, React + Express, Vue + Fastify, и т.п.)
    - Можно использовать любые готовые UI-библиотеки (Tailwind, MUI, Chakra UI и т.п.)
1. **Документация:**
    - README.md с инструкцией по запуску
    - Описание архитектуры (очень кратко как устроен сервис)
    - Используемые технологии

### Желательно:

- Базовая валидация на бэкенде
- Переменные окружения для конфигурации в файле .env, docker подтягивает переменные из этого файла

----

## Предоставляемые материалы

### Алгоритм расчёта

Ниже приложен проприетарный алгоритм на языке Go, который на вход получает все ответы пользователя и выдаёт результаты по ним. Логика алгоритма должна быть неизменной. 

```go
package insights

import (
	"encoding/json"
	"errors"
	"fmt"
	"math"
	"sort"
	"strings"
	"time"
)

// ---------- Enums ----------

type ActivityLevel string
const (
	ActivityLow      ActivityLevel = "Низкий"
	ActivityMedium   ActivityLevel = "Средний"
	ActivityHigh     ActivityLevel = "Высокий"
	ActivityVeryHigh ActivityLevel = "Очень высокий"
)

type Goal string
const (
	GoalFatLoss  Goal = "Похудение"
	GoalMassGain Goal = "Набор массы"
	GoalMaintain Goal = "Поддержание формы"
	GoalHealth   Goal = "Улучшение здоровья"
)

type FastFoodFrequency string
const (
	FastFoodNever     FastFoodFrequency = "Никогда"
	FastFoodRarely    FastFoodFrequency = "Редко"
	FastFoodSometimes FastFoodFrequency = "Иногда"
	FastFoodOften     FastFoodFrequency = "Часто"
	FastFoodVeryOften FastFoodFrequency = "Очень часто"
)

// ---------- Input ----------

type Answers struct {
	Name            string            `json:"name"`
	Age             int               `json:"age"`               // 18..80
	ActivityLevel   ActivityLevel     `json:"activity_level"`    // enum
	Goal            Goal              `json:"goal"`              // enum
	WorkoutsPerWeek int               `json:"workouts_per_week"` // 0..7
	SleepHours      float64           `json:"sleep_hours"`       // 4..12
	StressLevel     int               `json:"stress_level"`      // 1..10
	WaterLiters     float64           `json:"water_liters"`      // 0..5
	FastFood        FastFoodFrequency `json:"fastfood_frequency"`
	Smokes          bool              `json:"smokes"`
}

// ---------- Output ----------

type Summary struct {
	User struct {
		Name string `json:"name"`
		Age  int    `json:"age"`
		Goal Goal   `json:"goal"`
	} `json:"user"`

	// "Gauges": 0..100 (or 0..10 where noted)
	Gauges Gauges `json:"gauges"`

	// A lot of small components for charts
	Scores Scores `json:"scores"`

	// Radar chart (main)
	Radar []RadarPoint `json:"radar"`

	// Extra chart series: bars / stacked / donut style
	Charts Charts `json:"charts"`

	Insight Insight `json:"insight"`

	Recommendations struct {
		Top3 []Recommendation `json:"top_3"`
		All  []Recommendation `json:"all"`
	} `json:"recommendations"`

	Flags struct {
		RiskFlags    []string `json:"risk_flags"`
		DataQuality  []string `json:"data_quality"`
		Alerts       []Alert  `json:"alerts"`
	} `json:"flags"`

	Debug struct {
		SubScores map[string]int `json:"sub_scores"`
		Weights   map[string]int `json:"weights"`
		Notes     []string       `json:"notes"`
	} `json:"debug"`

	GeneratedAt string `json:"generated_at"`
	Version     string `json:"version"`
}

type Gauges struct {
	HealthIndex      int `json:"health_index"`       // 0..100
	ActivityScore    int `json:"activity_score"`     // 0..100
	RecoveryQuality  int `json:"recovery_quality"`   // 0..100
	LifestyleBalance int `json:"lifestyle_balance"`  // 0..100

	EnergyIndex      int `json:"energy_index"`       // 0..100
	MetabolicLoad    int `json:"metabolic_load"`     // 0..100 (higher = worse)
	CardioRisk       int `json:"cardio_risk"`        // 0..100 (higher = worse)
	Consistency      int `json:"consistency"`        // 0..100
	Readiness        int `json:"readiness"`          // 0..100 "today-like"
	Confidence       int `json:"confidence"`         // 0..100 how reliable the output is given answers
}

type Scores struct {
	// Atomic subscores 0..100
	Activity     int `json:"activity"`
	Sleep        int `json:"sleep"`
	Stress       int `json:"stress"`
	Hydration    int `json:"hydration"`
	Nutrition    int `json:"nutrition"`
	Smoking      int `json:"smoking"`
	AgeModifier  int `json:"age_modifier"`

	// Derived 0..100
	MovementNEAT int `json:"movement_neat"`
	RecoveryDebt int `json:"recovery_debt"` // 0..100 (higher = worse debt)
	NutritionStability int `json:"nutrition_stability"`
	HabitScore   int `json:"habit_score"`
}

type RadarPoint struct {
	Key   string `json:"key"`
	Label string `json:"label"`
	Value int    `json:"value"`
}

type Charts struct {
	// Bar chart: dimension scores
	Dimensions []ChartPoint `json:"dimensions"`

	// Donut: good vs needs-work (normalized)
	GoodVsNeedsWork Donut `json:"good_vs_needs_work"`

	// Stacked: "risk composition"
	RiskComposition []ChartPoint `json:"risk_composition"`

	// Percentiles vs "population-like" heuristic (not medical)
	Percentiles []ChartPoint `json:"percentiles"`

	// Progress suggestions: targets to reach next tier
	Targets []Target `json:"targets"`
}

type ChartPoint struct {
	Key   string `json:"key"`
	Label string `json:"label"`
	Value int    `json:"value"` // 0..100
}

type Donut struct {
	Good      int `json:"good"`       // 0..100
	NeedsWork int `json:"needs_work"` // 0..100
}

type Target struct {
	Key         string `json:"key"`
	Label       string `json:"label"`
	Current     int    `json:"current"` // 0..100
	NextTier    int    `json:"next_tier"`
	Suggested   string `json:"suggested"`
}

type Insight struct {
	SummaryText   string   `json:"summary_text"`
	Strengths     []string `json:"strengths"`
	Improvement   []string `json:"improvement_areas"`
	PersonaTag    string   `json:"persona_tag"` // e.g. "Стабильный прогрессор"
}

type Alert struct {
	Key      string `json:"key"`
	Severity string `json:"severity"` // info/warn/high
	Title    string `json:"title"`
	Body     string `json:"body"`
}

type Recommendation struct {
	Key      string `json:"key"`
	Title    string `json:"title"`
	Why      string `json:"why"`
	NextStep string `json:"next_step"`
	Priority int    `json:"priority"` // 1..100
	Category string `json:"category"`
}

// ---------- Public API ----------

func GenerateInsights(a Answers) (Summary, error) {
	var out Summary
	dq, notes, err := validate(a)
	if err != nil {
		return out, err
	}

	name := strings.TrimSpace(a.Name)
	if name == "" {
		name = "пользователь"
	}

	// --- Atomic subscores (0..100) ---
	sub := map[string]int{
		"activity":  scoreActivity(a.ActivityLevel, a.WorkoutsPerWeek),
		"sleep":     scoreSleep(a.SleepHours),
		"stress":    scoreStress(a.StressLevel),
		"hydration": scoreHydration(a.WaterLiters),
		"nutrition": scoreNutrition(a.FastFood),
		"smoking":   scoreSmoking(a.Smokes),
		"age":       scoreAgeModifier(a.Age),
	}

	// "proprietary" weights (tunable)
	weights := map[string]int{
		"activity":  20,
		"sleep":     20,
		"stress":    18,
		"hydration": 10,
		"nutrition": 18,
		"smoking":   10,
		"age":       4,
	}

	health := weightedAverage(sub, weights)

	// --- Derived components ---
	neat := scoreNEAT(a.ActivityLevel, a.WorkoutsPerWeek)               // everyday movement proxy
	recoveryDebt := scoreRecoveryDebt(a.SleepHours, a.StressLevel, a.WorkoutsPerWeek) // higher=bad
	nutritionStability := scoreNutritionStability(a.FastFood, a.StressLevel)
	habitScore := clampInt(int(math.Round(
		0.45*float64(sub["nutrition"]) +
			0.35*float64(sub["smoking"]) +
			0.20*float64(sub["hydration"]),
	)), 0, 100)

	activityScore := sub["activity"]

	recovery := clampInt(int(math.Round(
		0.55*float64(sub["sleep"]) +
			0.30*float64(sub["stress"]) +
			0.15*float64(balanceForTrainingLoad(a.WorkoutsPerWeek)),
	)), 0, 100)

	lifestyle := clampInt(int(math.Round(
		0.22*float64(sub["sleep"]) +
			0.22*float64(sub["stress"]) +
			0.20*float64(sub["nutrition"]) +
			0.18*float64(sub["hydration"]) +
			0.18*float64(neat),
	)), 0, 100)

	energy := clampInt(int(math.Round(
		0.40*float64(sub["sleep"]) +
			0.35*float64(sub["stress"]) +
			0.25*float64(sub["hydration"]),
	)), 0, 100)

	// These are "bad" indices: higher means worse.
	metabolicLoad := clampInt(int(math.Round(
		0.45*float64(100-sub["nutrition"]) +
			0.25*float64(100-sub["activity"]) +
			0.15*float64(100-sub["sleep"]) +
			0.15*float64(100-sub["hydration"]),
	)), 0, 100)

	cardioRisk := clampInt(int(math.Round(
		0.45*float64(boolToRisk(a.Smokes)) +
			0.20*float64(100-sub["activity"]) +
			0.20*float64(ageRisk(a.Age)) +
			0.15*float64(100-sub["sleep"]),
	)), 0, 100)

	consistency := scoreConsistency(a.WorkoutsPerWeek, a.SleepHours, a.FastFood, a.WaterLiters)
	readiness := scoreReadiness(recovery, energy, cardioRisk, metabolicLoad)

	confidence := scoreConfidence(a, dq)

	// --- Charts data ---
	radar := []RadarPoint{
		{Key: "activity", Label: "Активность", Value: sub["activity"]},
		{Key: "neat", Label: "Движение (NEAT)", Value: neat},
		{Key: "sleep", Label: "Сон", Value: sub["sleep"]},
		{Key: "stress", Label: "Стресс", Value: sub["stress"]},
		{Key: "hydration", Label: "Вода", Value: sub["hydration"]},
		{Key: "nutrition", Label: "Питание", Value: sub["nutrition"]},
		{Key: "habits", Label: "Привычки", Value: habitScore},
	}

	dimBars := []ChartPoint{
		{Key: "activity", Label: "Активность", Value: sub["activity"]},
		{Key: "sleep", Label: "Сон", Value: sub["sleep"]},
		{Key: "stress", Label: "Стресс", Value: sub["stress"]},
		{Key: "hydration", Label: "Вода", Value: sub["hydration"]},
		{Key: "nutrition", Label: "Питание", Value: sub["nutrition"]},
		{Key: "habits", Label: "Привычки", Value: habitScore},
	}

	// Risk composition donut/bars
	riskComp := []ChartPoint{
		{Key: "smoking_risk", Label: "Курение", Value: boolToRisk(a.Smokes)},
		{Key: "sleep_risk", Label: "Сон", Value: 100 - sub["sleep"]},
		{Key: "stress_risk", Label: "Стресс", Value: 100 - sub["stress"]},
		{Key: "activity_risk", Label: "Активность", Value: 100 - sub["activity"]},
		{Key: "nutrition_risk", Label: "Питание", Value: 100 - sub["nutrition"]},
	}

	// Percentiles: heuristics (not medical, but great for UI)
	percentiles := buildPercentiles(health, activityScore, recovery, lifestyle, cardioRisk)

	good := clampInt(int(math.Round(
		0.30*float64(health) +
			0.20*float64(recovery) +
			0.20*float64(lifestyle) +
			0.15*float64(energy) +
			0.15*float64(consistency),
	)), 0, 100)
	donut := Donut{Good: good, NeedsWork: 100 - good}

	targets := buildTargets(sub, neat, habitScore, recoveryDebt)

	// --- Text blocks ---
	flags := buildFlagsAndAlerts(a, sub, recoveryDebt, metabolicLoad, cardioRisk, dq)
	strengths, improvements := buildStrengthsAndImprovements(a, sub, neat, habitScore, recoveryDebt, nutritionStability)
	recs := buildRecommendations(a, sub, health, recovery, lifestyle, cardioRisk, metabolicLoad, recoveryDebt, confidence)

	persona := personaTag(health, consistency, cardioRisk, recoveryDebt)

	out.User.Name = name
	out.User.Age = a.Age
	out.User.Goal = a.Goal

	out.Gauges = Gauges{
		HealthIndex:      health,
		ActivityScore:    activityScore,
		RecoveryQuality:  recovery,
		LifestyleBalance: lifestyle,
		EnergyIndex:      energy,
		MetabolicLoad:    metabolicLoad,
		CardioRisk:       cardioRisk,
		Consistency:      consistency,
		Readiness:        readiness,
		Confidence:       confidence,
	}

	out.Scores = Scores{
		Activity:     sub["activity"],
		Sleep:        sub["sleep"],
		Stress:       sub["stress"],
		Hydration:    sub["hydration"],
		Nutrition:    sub["nutrition"],
		Smoking:      sub["smoking"],
		AgeModifier:  sub["age"],
		MovementNEAT: neat,
		RecoveryDebt: recoveryDebt,
		NutritionStability: nutritionStability,
		HabitScore:   habitScore,
	}

	out.Radar = radar

	out.Charts = Charts{
		Dimensions:       dimBars,
		GoodVsNeedsWork:  donut,
		RiskComposition:  normalizeTo100(riskComp),
		Percentiles:      percentiles,
		Targets:          targets,
	}

	out.Insight = Insight{
		SummaryText: buildSummaryText(name, a, out.Gauges, strengths, improvements),
		Strengths:   strengths,
		Improvement: improvements,
		PersonaTag:  persona,
	}

	out.Recommendations.Top3 = topNRecommendations(recs, 3)
	out.Recommendations.All = recs

	out.Flags.RiskFlags = flags.risk
	out.Flags.DataQuality = flags.dataQuality
	out.Flags.Alerts = flags.alerts

	out.Debug.SubScores = sub
	out.Debug.Weights = weights
	out.Debug.Notes = notes

	out.GeneratedAt = time.Now().UTC().Format(time.RFC3339)
	out.Version = "insights.v2"

	return out, nil
}

func GenerateInsightsJSON(a Answers) ([]byte, error) {
	s, err := GenerateInsights(a)
	if err != nil {
		return nil, err
	}
	return json.MarshalIndent(s, "", "  ")
}

// ---------- Validation ----------

func validate(a Answers) (dq []string, notes []string, err error) {
	if strings.TrimSpace(a.Name) == "" {
		dq = append(dq, "Имя не заполнено — будет использован плейсхолдер.")
	}
	if a.Age < 18 || a.Age > 80 {
		return dq, notes, fmt.Errorf("age out of range (18..80): %d", a.Age)
	}
	if a.WorkoutsPerWeek < 0 || a.WorkoutsPerWeek > 7 {
		return dq, notes, fmt.Errorf("workouts_per_week out of range (0..7): %d", a.WorkoutsPerWeek)
	}
	if a.SleepHours < 4 || a.SleepHours > 12 {
		return dq, notes, fmt.Errorf("sleep_hours out of range (4..12): %.2f", a.SleepHours)
	}
	if a.StressLevel < 1 || a.StressLevel > 10 {
		return dq, notes, fmt.Errorf("stress_level out of range (1..10): %d", a.StressLevel)
	}
	if a.WaterLiters < 0 || a.WaterLiters > 5 {
		return dq, notes, fmt.Errorf("water_liters out of range (0..5): %.2f", a.WaterLiters)
	}
	if !isOneOfActivity(a.ActivityLevel) {
		return dq, notes, errors.New("unknown activity_level")
	}
	if !isOneOfGoal(a.Goal) {
		return dq, notes, errors.New("unknown goal")
	}
	if !isOneOfFastFood(a.FastFood) {
		return dq, notes, errors.New("unknown fastfood_frequency")
	}

	// Soft inconsistencies → confidence penalty later
	if a.WorkoutsPerWeek == 0 && (a.ActivityLevel == ActivityHigh || a.ActivityLevel == ActivityVeryHigh) {
		dq = append(dq, "Несостыковка: высокий уровень активности при 0 тренировок/нед.")
		notes = append(notes, "mismatch.activity_vs_workouts")
	}
	if a.WorkoutsPerWeek >= 6 && a.ActivityLevel == ActivityLow {
		dq = append(dq, "Несостыковка: низкий уровень активности при 6–7 тренировок/нед.")
		notes = append(notes, "mismatch.activity_low_but_many_workouts")
	}
	if a.WaterLiters == 0 {
		dq = append(dq, "Вода указана как 0 л — возможно, значение пропущено.")
		notes = append(notes, "water.zero")
	}
	if a.SleepHours <= 4.5 {
		dq = append(dq, "Очень низкий сон — проверьте, что указано среднее значение.")
		notes = append(notes, "sleep.very_low")
	}
	return dq, notes, nil
}

func isOneOfActivity(v ActivityLevel) bool {
	switch v {
	case ActivityLow, ActivityMedium, ActivityHigh, ActivityVeryHigh:
		return true
	default:
		return false
	}
}
func isOneOfGoal(v Goal) bool {
	switch v {
	case GoalFatLoss, GoalMassGain, GoalMaintain, GoalHealth:
		return true
	default:
		return false
	}
}
func isOneOfFastFood(v FastFoodFrequency) bool {
	switch v {
	case FastFoodNever, FastFoodRarely, FastFoodSometimes, FastFoodOften, FastFoodVeryOften:
		return true
	default:
		return false
	}
}

// ---------- Core scoring ----------

func scoreActivity(level ActivityLevel, workouts int) int {
	base := map[ActivityLevel]int{
		ActivityLow:      25,
		ActivityMedium:   50,
		ActivityHigh:     70,
		ActivityVeryHigh: 85,
	}[level]
	bonus := clampInt(workouts*4, 0, 28)

	// mismatch penalties
	mismatch := 0
	if (level == ActivityVeryHigh || level == ActivityHigh) && workouts <= 1 {
		mismatch += 10
	}
	if level == ActivityLow && workouts >= 5 {
		mismatch += 6
	}
	return clampInt(base+bonus-mismatch, 0, 100)
}

func scoreNEAT(level ActivityLevel, workouts int) int {
	// Proxy for non-exercise activity thermogenesis:
	// people who train 3x/week can still be sedentary; level helps.
	base := map[ActivityLevel]int{
		ActivityLow:      30,
		ActivityMedium:   55,
		ActivityHigh:     70,
		ActivityVeryHigh: 80,
	}[level]
	// Small lift for workouts, but capped
	bonus := clampInt(workouts*3, 0, 18)
	return clampInt(base+bonus, 0, 100)
}

func scoreSleep(hours float64) int {
	opt := 8.0
	diff := math.Abs(hours - opt)
	score := 100.0 - (diff*diff*6.0) // quadratic penalty
	return clampInt(int(math.Round(score)), 0, 100)
}

func scoreStress(stress int) int {
	// 1 => 100, 10 => 10
	score := 110 - stress*10
	return clampInt(score, 0, 100)
}

func scoreHydration(liters float64) int {
	if liters <= 0 {
		return 0
	}
	score := 40 + liters*24 // 2.5 => 100
	return clampInt(int(math.Round(score)), 0, 100)
}

func scoreNutrition(ff FastFoodFrequency) int {
	switch ff {
	case FastFoodNever:
		return 95
	case FastFoodRarely:
		return 80
	case FastFoodSometimes:
		return 60
	case FastFoodOften:
		return 35
	case FastFoodVeryOften:
		return 15
	default:
		return 50
	}
}

func scoreNutritionStability(ff FastFoodFrequency, stress int) int {
	// The idea: stress often destabilizes food choices; reflect in a "stability" metric.
	base := scoreNutrition(ff)
	penalty := 0
	if stress >= 8 {
		penalty = 12
	} else if stress >= 6 {
		penalty = 6
	}
	return clampInt(base-penalty, 0, 100)
}

func scoreSmoking(smokes bool) int {
	if smokes {
		return 20
	}
	return 90
}

func scoreAgeModifier(age int) int {
	// Small modifier score: 18 => 95, 80 => 55 (not medical!)
	t := float64(age-18) / float64(80-18) // 0..1
	score := 95 - t*40
	return clampInt(int(math.Round(score)), 0, 100)
}

// Higher = worse (debt)
func scoreRecoveryDebt(sleep float64, stress int, workouts int) int {
	debt := 0.0
	// sleep shortage
	if sleep < 7.0 {
		debt += (7.0 - sleep) * 18.0 // up to ~54 points at 4h
	}
	// stress load
	debt += float64(max(0, stress-5)) * 8.0 // stress above 5 adds debt
	// training load
	if workouts >= 5 {
		debt += float64(workouts-4) * 7.0
	}
	return clampInt(int(math.Round(debt)), 0, 100)
}

// Consistency: signals how "repeatable" the lifestyle is.
func scoreConsistency(workouts int, sleep float64, ff FastFoodFrequency, water float64) int {
	s := 60

	// workouts: regularity
	switch {
	case workouts == 0:
		s -= 10
	case workouts == 1:
		s -= 5
	case workouts >= 2 && workouts <= 4:
		s += 10
	case workouts >= 5:
		s += 6
	}

	// sleep
	if sleep >= 7.0 && sleep <= 9.0 {
		s += 12
	} else if sleep < 6.0 {
		s -= 12
	} else {
		s -= 4
	}

	// fastfood
	if ff == FastFoodOften || ff == FastFoodVeryOften {
		s -= 10
	} else if ff == FastFoodNever || ff == FastFoodRarely {
		s += 6
	}

	// water
	if water >= 1.8 {
		s += 6
	} else if water < 1.0 {
		s -= 8
	}

	return clampInt(s, 0, 100)
}

// “Today-like” readiness
func scoreReadiness(recovery, energy, cardioRisk, metabolicLoad int) int {
	// readiness gets reduced by risks
	r := 0.55*float64(recovery) + 0.45*float64(energy)
	r -= 0.20*float64(cardioRisk)
	r -= 0.10*float64(metabolicLoad)
	return clampInt(int(math.Round(r)), 0, 100)
}

func balanceForTrainingLoad(workouts int) int {
	switch {
	case workouts == 0:
		return 60
	case workouts <= 2:
		return 75
	case workouts <= 4:
		return 90
	case workouts <= 6:
		return 80
	default:
		return 70
	}
}

// Confidence score based on data quality + odd combos.
func scoreConfidence(a Answers, dq []string) int {
	c := 92

	// missing name is minor
	if strings.TrimSpace(a.Name) == "" {
		c -= 2
	}
	// each dq warning reduces confidence a bit
	c -= len(dq) * 6

	// extreme values reduce confidence slightly
	if a.SleepHours <= 4.5 || a.SleepHours >= 11.5 {
		c -= 6
	}
	if a.WaterLiters == 0 || a.WaterLiters >= 4.8 {
		c -= 6
	}
	return clampInt(c, 40, 100)
}

// ---------- Flags / Alerts ----------

type builtFlags struct {
	risk        []string
	dataQuality []string
	alerts      []Alert
}

func buildFlagsAndAlerts(a Answers, sub map[string]int, recoveryDebt, metabolicLoad, cardioRisk int, dq []string) builtFlags {
	var f builtFlags
	f.dataQuality = append(f.dataQuality, dq...)

	if a.Smokes {
		f.risk = append(f.risk, "Курение: снижает выносливость и общий индекс здоровья.")
		f.alerts = append(f.alerts, Alert{
			Key: "smoking", Severity: "high",
			Title: "Фактор риска: курение",
			Body:  "Даже сокращение количества сигарет улучшает метрики восстановления и кардио-риска.",
		})
	}
	if a.SleepHours < 6.0 {
		f.risk = append(f.risk, "Сон < 6 часов: восстановление и энергия вероятно проседают.")
		f.alerts = append(f.alerts, Alert{
			Key: "sleep_low", Severity: "high",
			Title: "Критически мало сна",
			Body:  "Попробуйте добавить хотя бы +30 минут сна в течение ближайшей недели.",
		})
	}
	if a.StressLevel >= 8 {
		f.risk = append(f.risk, "Стресс 8–10: риск выгорания и срывов режима.")
		f.alerts = append(f.alerts, Alert{
			Key: "stress_high", Severity: "warn",
			Title: "Высокий стресс",
			Body:  "Паузы/прогулки/дыхание по 5 минут 2 раза в день уже дают эффект на самочувствие.",
		})
	}
	if a.WaterLiters < 1.2 {
		f.risk = append(f.risk, "Вода < 1.2 л: возможны скачки аппетита и усталость.")
		f.alerts = append(f.alerts, Alert{
			Key: "water_low", Severity: "info",
			Title: "Низкое потребление воды",
			Body:  "Поднимайте объём постепенно: +0.3–0.5 л/день.",
		})
	}
	if a.FastFood == FastFoodOften || a.FastFood == FastFoodVeryOften {
		f.risk = append(f.risk, "Фастфуд часто: нагрузка на метаболический профиль выше.")
	}

	// Derived alerts
	if recoveryDebt >= 60 {
		f.alerts = append(f.alerts, Alert{
			Key: "recovery_debt", Severity: "warn",
			Title: "Накоплен долг восстановления",
			Body:  "Сон/стресс/нагрузка сейчас складываются в риск перетренированности или отката.",
		})
	}
	if cardioRisk >= 65 {
		f.alerts = append(f.alerts, Alert{
			Key: "cardio_risk", Severity: "warn",
			Title: "Повышенный кардио-риск (по анкете)",
			Body:  "Это не диагноз. Улучшайте сон и активность, а при жалобах — консультируйтесь с врачом.",
		})
	}
	if metabolicLoad >= 70 {
		f.alerts = append(f.alerts, Alert{
			Key: "metabolic_load", Severity: "info",
			Title: "Высокая метаболическая нагрузка",
			Body:  "Чаще всего улучшается через питание (реже фастфуд) и регулярное движение.",
		})
	}

	// If everything is fine: positive info
	if len(f.alerts) == 0 && sub["sleep"] >= 75 && sub["nutrition"] >= 70 && sub["stress"] >= 65 {
		f.alerts = append(f.alerts, Alert{
			Key: "green_zone", Severity: "info",
			Title: "Вы в «зелёной зоне»",
			Body:  "Сейчас лучшее — закрепить привычки и улучшать показатели точечно.",
		})
	}

	return f
}

// ---------- Strengths / Improvements / Persona ----------

func buildStrengthsAndImprovements(a Answers, sub map[string]int, neat, habitScore, recoveryDebt, nutritionStability int) ([]string, []string) {
	type item struct {
		val int
		hi  string
		lo  string
	}

	highs := []item{
		{val: sub["sleep"], hi: "Сон близок к оптимальному — это ускоряет восстановление.", lo: "Наладьте сон: цель — ~7–8 часов в среднем."},
		{val: sub["stress"], hi: "Стресс под контролем — проще держать режим и прогрессировать.", lo: "Снизьте стресс: он напрямую влияет на восстановление и пищевые привычки."},
		{val: sub["activity"], hi: "Хорошая активность — сильная база для формы и здоровья.", lo: "Добавьте регулярность движения: 2–3 тренировки или больше шагов дадут быстрый эффект."},
		{val: neat, hi: "Неплохой уровень ежедневного движения (NEAT).", lo: "Увеличьте ежедневное движение: прогулки/шаги — самый простой рычаг."},
		{val: habitScore, hi: "Привычки в целом поддерживают здоровье.", lo: "Улучшите привычки: вода/фастфуд/курение сильнее всего двигают индекс."},
		{val: nutritionStability, hi: "Питание выглядит достаточно устойчивым.", lo: "Стабилизируйте питание: начните с 1 «якорного» приёма пищи в день."},
	}

	var strength []string
	var improve []string

	// pick top 3 highs
	sort.Slice(highs, func(i, j int) bool { return highs[i].val > highs[j].val })
	for i := 0; i < min(3, len(highs)); i++ {
		if highs[i].val >= 72 {
			strength = append(strength, highs[i].hi)
		}
	}

	// pick bottom 3 lows
	sort.Slice(highs, func(i, j int) bool { return highs[i].val < highs[j].val })
	for i := 0; i < min(3, len(highs)); i++ {
		if highs[i].val <= 58 {
			improve = append(improve, highs[i].lo)
		}
	}

	// recovery debt explicit
	if recoveryDebt >= 60 {
		improve = appendUnique(improve, "Сначала закройте «долг восстановления» (сон/стресс/нагрузка), потом ускоряйте прогресс.")
	}

	// goal-tailored hint
	switch a.Goal {
	case GoalFatLoss:
		improve = appendUnique(improve, "Для похудения ключ — стабильность: сон + питание + шаги.")
	case GoalMassGain:
		improve = appendUnique(improve, "Для набора массы: 3 силовые/нед и приоритет восстановления.")
	case GoalMaintain:
		improve = appendUnique(improve, "Для поддержания формы: удерживать привычки важнее, чем «идеально» тренироваться.")
	case GoalHealth:
		improve = appendUnique(improve, "Для здоровья: сон/вода/движение — самые быстрые рычаги.")
	}

	return strength, improve
}

func personaTag(health, consistency, cardioRisk, recoveryDebt int) string {
	switch {
	case health >= 80 && consistency >= 75 && cardioRisk < 40:
		return "Стабильный прогрессор"
	case recoveryDebt >= 60:
		return "Накапливает усталость"
	case cardioRisk >= 65:
		return "Нужно снизить риски"
	case consistency < 55:
		return "Нужен простой режим"
	default:
		return "Умеренный баланс"
}

// ---------- Recommendations (expanded) ----------

func buildRecommendations(a Answers, sub map[string]int, health, recovery, lifestyle, cardioRisk, metabolicLoad, recoveryDebt, confidence int) []Recommendation {
	var recs []Recommendation

	// Tiering helper
	tier := func(v int) string {
		switch {
		case v >= 80:
			return "high"
		case v >= 60:
			return "mid"
		default:
			return "low"
		}
	}

	// Sleep
	if tier(sub["sleep"]) != "high" {
		recs = append(recs, Recommendation{
			Key: "sleep_upgrade",
			Title: "Улучшить сон (первый рычаг)",
			Why: fmt.Sprintf("Сон %d/100 — он сильнее всего влияет на восстановление и энергию.", sub["sleep"]),
			NextStep: "План на 7 дней: фиксированный подъём + уберите экран за 45 минут до сна.",
			Priority: 88,
			Category: "sleep",
		})
	}

	// Stress
	if tier(sub["stress"]) == "low" || a.StressLevel >= 7 {
		recs = append(recs, Recommendation{
			Key: "stress_protocol",
			Title: "Протокол снижения стресса",
			Why: "Стресс напрямую снижает качество восстановления и повышает вероятность срывов.",
			NextStep: "2× в день по 5 минут: прогулка/дыхание + один «безэкранный» слот вечером.",
			Priority: 82,
			Category: "stress",
		})
	}

	// Hydration
	if sub["hydration"] < 70 {
		recs = append(recs, Recommendation{
			Key: "water_routine",
			Title: "Сделать воду автоматической привычкой",
			Why: fmt.Sprintf("Вода %d/100 — это простой и быстрый апгрейд самочувствия.", sub["hydration"]),
			NextStep: "Поставьте бутылку 0.5 л на рабочий стол и выпивайте 2 такие до 16:00.",
			Priority: 62,
			Category: "hydration",
		})
	}

	// Nutrition
	if sub["nutrition"] < 70 {
		recs = append(recs, Recommendation{
			Key: "nutrition_anchor",
			Title: "Якорный приём пищи",
			Why: "Стабильный один приём в день резко улучшает общий рацион без силы воли.",
			NextStep: "Ежедневно: белок + овощи + сложные углеводы (или фрукты) — в одном приёме.",
			Priority: 74,
			Category: "nutrition",
		})
	}
	if a.FastFood == FastFoodOften || a.FastFood == FastFoodVeryOften {
		recs = append(recs, Recommendation{
			Key: "fastfood_stepdown",
			Title: "Снизить фастфуд на один шаг",
			Why: "Частый фастфуд повышает метаболическую нагрузку.",
			NextStep: "На ближайшие 14 дней: замените 1 фастфуд-приём на альтернативу (bowl/суп/салат+белок).",
			Priority: 79,
			Category: "nutrition",
		})
	}

	// Smoking
	if a.Smokes {
		recs = append(recs, Recommendation{
			Key: "smoking_reduce",
			Title: "Сократить курение",
			Why: fmt.Sprintf("Кардио-риск %d/100 частично формируется привычками.", cardioRisk),
			NextStep: "Выберите шаг: минус 1 сиг/день или «окна без курения» до обеда.",
			Priority: 92,
			Category: "habits",
		})
	}

	// Activity
	if a.WorkoutsPerWeek <= 1 {
		recs = append(recs, Recommendation{
			Key: "workouts_2x",
			Title: "Минимум эффективности: 2 тренировки/нед",
			Why: "С 2 тренировками прогресс становится предсказуемым.",
			NextStep: "2× по 35–45 минут: базовые упражнения на всё тело + прогулки в остальные дни.",
			Priority: 77,
			Category: "activity",
		})
	} else if a.WorkoutsPerWeek >= 6 && (recoveryDebt >= 55 || a.SleepHours < 7 || a.StressLevel >= 7) {
		recs = append(recs, Recommendation{
			Key: "deload_week",
			Title: "Неделя разгрузки",
			Why: "Много тренировок на фоне сна/стресса часто накапливает долг восстановления.",
			NextStep: "1–2 дня замените на лёгкую активность: 30–45 мин ходьбы/мобилити.",
			Priority: 73,
			Category: "recovery",
		})
	}

	// Goal extras
	switch a.Goal {
	case GoalFatLoss:
		recs = append(recs, Recommendation{
			Key: "steps_goal",
			Title: "Добавить шаги",
			Why: "Шаги увеличивают расход энергии без сильной нагрузки на восстановление.",
			NextStep: "Цель на 10 дней: +2000 шагов к текущему уровню (или 7000–9000/день).",
			Priority: 58,
			Category: "activity",
		})
	case GoalMassGain:
		recs = append(recs, Recommendation{
			Key: "strength_plan",
			Title: "Силовой план с прогрессией",
			Why: "Для набора массы важны прогрессия нагрузки и восстановление.",
			NextStep: "3×/нед: жим/тяга/присед (вариации) + ведите веса/повторы.",
			Priority: 60,
			Category: "activity",
		})
	}

	// If low confidence, add a meta-rec
	if confidence < 70 {
		recs = append(recs, Recommendation{
			Key: "data_check",
			Title: "Уточнить ответы анкеты",
			Why: "Есть несостыковки/крайние значения — это снижает точность рекомендаций.",
			NextStep: "Проверьте сон/воду/тренировки и заполните заново — дашборд станет точнее.",
			Priority: 50,
			Category: "meta",
		})
	}

	sort.SliceStable(recs, func(i, j int) bool { return recs[i].Priority > recs[j].Priority })
	return dedupeRecommendations(recs)
}

// ---------- Summary text ----------

func buildSummaryText(name string, a Answers, g Gauges, strengths, improvements []string) string {
	var b strings.Builder
	fmt.Fprintf(&b, "Привет, %s! Индекс здоровья — %d/100; готовность — %d/100; уверенность расчёта — %d/100. ",
		name, g.HealthIndex, g.Readiness, g.Confidence)

	if len(strengths) > 0 {
		fmt.Fprintf(&b, "Сильная сторона: %s ", trimSentence(strengths[0]))
	}
	if len(improvements) > 0 {
		fmt.Fprintf(&b, "Зона роста: %s", trimSentence(improvements[0]))
	} else {
		b.WriteString("Показатели ровные — можно улучшать точечно без резких изменений.")
	}
	return b.String()
}

// ---------- Percentiles / Targets ----------

func buildPercentiles(health, activity, recovery, lifestyle, cardioRisk int) []ChartPoint {
	// Heuristic mapping into “percentile-like” UI number:
	// higher health/activity/recovery/lifestyle => higher percentile,
	// higher cardioRisk => lower percentile.
	return []ChartPoint{
		{Key: "health_pct", Label: "Индекс здоровья (перцентиль)", Value: clampInt(int(math.Round(float64(health)*0.9+10)), 0, 100)},
		{Key: "activity_pct", Label: "Активность (перцентиль)", Value: clampInt(int(math.Round(float64(activity)*0.95+5)), 0, 100)},
		{Key: "recovery_pct", Label: "Восстановление (перцентиль)", Value: clampInt(int(math.Round(float64(recovery)*0.9+10)), 0, 100)},
		{Key: "balance_pct", Label: "Баланс (перцентиль)", Value: clampInt(int(math.Round(float64(lifestyle)*0.9+10)), 0, 100)},
		{Key: "risk_pct", Label: "Кардио-риск (перцентиль ниже = лучше)", Value: clampInt(100-cardioRisk, 0, 100)},
	}
}

func buildTargets(sub map[string]int, neat, habitScore, recoveryDebt int) []Target {
	var targets []Target

	// Next tiers (simple)
	add := func(key, label string, current int, next int, suggested string) {
		if current < next {
			targets = append(targets, Target{
				Key: key, Label: label, Current: current, NextTier: next, Suggested: suggested,
			})
		}
	}

	add("sleep", "Сон", sub["sleep"], nextTier(sub["sleep"]), "Добавьте +30 минут ко сну и зафиксируйте подъём.")
	add("hydration", "Вода", sub["hydration"], nextTier(sub["hydration"]), "Добавьте +0.5 л/день (постепенно).")
	add("nutrition", "Питание", sub["nutrition"], nextTier(sub["nutrition"]), "Снизьте фастфуд на 1 шаг и сделайте 1 «якорный» приём пищи.")
	add("activity", "Активность", sub["activity"], nextTier(sub["activity"]), "Доведите тренировки до 2–3/нед или добавьте шаги.")
	add("neat", "Движение (NEAT)", neat, nextTier(neat), "Поставьте цель по шагам и делайте 2 короткие прогулки в день.")
	add("habits", "Привычки", habitScore, nextTier(habitScore), "Вода + меньше фастфуда + (если нужно) снижение курения.")
	// recovery debt is inverse: lower is better
	if recoveryDebt > 35 {
		targets = append(targets, Target{
			Key: "recovery_debt", Label: "Долг восстановления", Current: 100 - recoveryDebt, NextTier: 70,
			Suggested: "Снизьте нагрузку на неделю и добавьте сон/антистресс.",
		})
	}
	return targets
}

func nextTier(v int) int {
	switch {
	case v < 40:
		return 55
	case v < 55:
		return 70
	case v < 70:
		return 82
	default:
		return 90
}

// normalize list of values to sum to 100 (for stacked bars/pie)
func normalizeTo100(xs []ChartPoint) []ChartPoint {
	total := 0
	for _, x := range xs {
		total += max(0, x.Value)
	}
	if total == 0 {
		return xs
	}
	out := make([]ChartPoint, 0, len(xs))
	acc := 0
	for i, x := range xs {
		v := max(0, x.Value)
		p := int(math.Round(float64(v) * 100.0 / float64(total)))
		// ensure sums to 100
		if i == len(xs)-1 {
			p = 100 - acc
		} else {
			acc += p
		}
		out = append(out, ChartPoint{Key: x.Key, Label: x.Label, Value: clampInt(p, 0, 100)})
	}
	return out
}

// ---------- Helpers ----------

func weightedAverage(sub map[string]int, w map[string]int) int {
	sumW := 0
	sum := 0
	for k, weight := range w {
		sumW += weight
		sum += sub[k] * weight
	}
	if sumW == 0 {
		return 0
	}
	return clampInt(int(math.Round(float64(sum)/float64(sumW))), 0, 100)
}

func boolToRisk(smokes bool) int {
	if smokes { return 90 }
	return 10
}

func ageRisk(age int) int {
	// 18 => 10, 80 => 70 (not medical)
	t := float64(age-18) / float64(80-18)
	return clampInt(int(math.Round(10 + t*60)), 0, 100)
}

func clampInt(v, lo, hi int) int {
	if v < lo { return lo }
	if v > hi { return hi }
	return v
}
func max(a, b int) int {
	if a > b { return a }
	return b
}
func min(a, b int) int {
	if a < b { return a }
	return b
}
func appendUnique(xs []string, s string) []string {
	for _, x := range xs {
		if x == s { return xs }
	}
	return append(xs, s)
}
func trimSentence(s string) string {
	s = strings.TrimSpace(s)
	s = strings.TrimSuffix(s, ".")
	return s + "."
}
func topNRecommendations(recs []Recommendation, n int) []Recommendation {
	if len(recs) <= n { return recs }
	return recs[:n]
}
func dedupeRecommendations(recs []Recommendation) []Recommendation {
	seen := map[string]bool{}
	out := make([]Recommendation, 0, len(recs))
	for _, r := range recs {
		if r.Key == "" { continue }
		if seen[r.Key] { continue }
		seen[r.Key] = true
		out = append(out, r)
	}
	return out
}


```

----

## Критерии оценки

1. **Функциональность** (40%):
    - Работоспособность всех компонентов
    - Корректная интеграция фронтенда и бэкенда
    - Сохранение и получение данных
1. **Качество кода** (15%):
    - Структура проекта
    - Читаемость кода
    - Использование best practices
1. **UX/UI** (30%):
    - Визуальная привлекательность
    - Удобство использования
    - Адаптивность
1. **Документация и деплой** (15%):
    - Качество README и сопровождения
    - Простота запуска через Docker

----

## Формат сдачи

1. Ссылка на публичный репозиторий на GitHub/GitLab/BitBucket с:
    - Исходным кодом
    - docker-compose.yml
    - README.md с инструкцией по запуску
1. Инструкция должна позволять запустить проект одной командой:

```bash
docker compose up
```

1. После запуска приложение должно быть доступно по адресу `http://localhost:3000`

----

## Ограничения

- Никакой аутентификации
- Не нужно реализовывать админ-панель
- Фокус на MVP: работающее решение важнее идеального кода
- Используйте готовые библиотеки и компоненты где возможно

----

## Вопросы?

Если что-то неясно в задании, сделайте разумные предположения и опишите их в README. Мы оцениваем способность принимать решения в условиях неопределённости.