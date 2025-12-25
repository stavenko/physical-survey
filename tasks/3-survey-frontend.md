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
│   UI Library: Tailwind CSS                                      │
│   Charts: Apache ECharts (echarts-for-react)                    │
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

**Multi-screen sales landing with countdown timer (12h) and 40% discount CTA**

---

#### Screen 1: Hero (Pre-sales for loyal customers)

```
┌─────────────────────────────────────────────────────────────────┐
│                         Header + Logo                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ⏰ Скидка 40% истекает через: 11:45:32                        │
│                                                                 │
│   Эксклюзив для подписчиков Physical                           │
│                                                                 │
│   УЗНАЙ СВОЙ ИНДЕКС ЗДОРОВЬЯ                                   │
│   И ПОЛУЧИ ПЕРСОНАЛЬНЫЙ ПЛАН                                   │
│   ТРАНСФОРМАЦИИ СО СКИДКОЙ 40%                                 │
│                                                                 │
│   Пройди короткий опрос — мы покажем твои точки роста          │
│   и составим план, который реально работает.                   │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │  ① Опрос 2 мин  →  ② Индекс здоровья  →  ③ Скидка 40%  │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│              [ Начать бесплатный опрос → ]                     │
│               Это займёт всего 2 минуты                        │
│                                                                 │
│   🎁 Бонус: Чек-лист "7 дней к новым привычкам" в подарок      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Текст:**
- Заголовок: `Эксклюзив для подписчиков Physical`
- Главный: `УЗНАЙ СВОЙ ИНДЕКС ЗДОРОВЬЯ И ПОЛУЧИ ПЕРСОНАЛЬНЫЙ ПЛАН ТРАНСФОРМАЦИИ СО СКИДКОЙ 40%`
- Подзаголовок: `Пройди короткий опрос — мы покажем твои точки роста и составим план, который реально работает.`
- Шаги: `① Опрос 2 мин → ② Твой индекс здоровья → ③ Скидка 40% на план`
- CTA: `Начать бесплатный опрос →`
- Под кнопкой: `Это займёт всего 2 минуты`
- Бонус: `Чек-лист "7 дней к новым привычкам" в подарок`

---

#### Screen 2: Social Proof (User testimonials)

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   Более 12 000 человек уже прошли трансформацию               │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ ⭐⭐⭐⭐⭐                                                │   │
│   │ "Думала, опять очередная диета. Но тут всё по-другому:  │   │
│   │ без голодовок, без срывов. За 3 месяца минус 8 кг       │   │
│   │ и наконец-то энергия на жизнь!"                         │   │
│   │                                        — Анна, 34 года  │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ ⭐⭐⭐⭐⭐                                                │   │
│   │ "Я скептик, но цифры не врут: давление в норме,         │   │
│   │ сахар стабильный, а я просто ем нормально. Магия."      │   │
│   │                                      — Дмитрий, 42 года │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ ⭐⭐⭐⭐⭐                                                │   │
│   │ "После родов не могла вернуться в форму 2 года.         │   │
│   │ Здесь получилось за 4 месяца — и без ущерба для ГВ."    │   │
│   │                                       — Мария, 29 лет   │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│         [ Хочу такой же результат → ]                          │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Текст:**
- Заголовок: `Более 12 000 человек уже прошли трансформацию`
- Отзыв 1 (Анна, 34): `"Думала, опять очередная диета. Но тут всё по-другому: без голодовок, без срывов. За 3 месяца минус 8 кг и наконец-то энергия на жизнь!"`
- Отзыв 2 (Дмитрий, 42): `"Я скептик, но цифры не врут: давление в норме, сахар стабильный, а я просто ем нормально. Магия."`
- Отзыв 3 (Мария, 29): `"После родов не могла вернуться в форму 2 года. Здесь получилось за 4 месяца — и без ущерба для ГВ."`
- CTA: `Пройти опрос за 2 минуты →`

---

#### Screen 3: Expertise (5 key points)

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   Почему нам доверяют?                                         │
│                                                                 │
│   ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐
│   │ 👨‍⚕️      │  │ 🎯      │  │ 🔬      │  │ 📅      │  │ ✅      │
│   │Команда  │  │Индивид. │  │Научная  │  │10 лет   │  │12 000+  │
│   │экспертов│  │подход   │  │база     │  │на рынке │  │клиентов │
│   └─────────┘  └─────────┘  └─────────┘  └─────────┘  └─────────┘
│                                                                 │
│   👨‍⚕️ Команда экспертов                                         │
│   Нутрициологи, тренеры и врачи с медицинским образованием     │
│                                                                 │
│   🎯 Индивидуальный подход                                      │
│   Никаких шаблонов — план строится под твой ритм жизни         │
│                                                                 │
│   🔬 Научная база                                               │
│   Методология основана на доказательной медицине и нутрициологии│
│                                                                 │
│   📅 10 лет на рынке                                            │
│   Мы начали в 2015 и знаем, что работает, а что — нет          │
│                                                                 │
│   ✅ 12 000+ успешных трансформаций                             │
│   Реальные результаты реальных людей                           │
│                                                                 │
│         [ Узнать свой индекс здоровья → ]                      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Текст:**
- Заголовок: `Почему нам доверяют?`
- Пункт 1: `Команда экспертов` — `Нутрициологи, тренеры и врачи с медицинским образованием`
- Пункт 2: `Индивидуальный подход` — `Никаких шаблонов — план строится под твой ритм жизни`
- Пункт 3: `Научная база` — `Методология основана на доказательной медицине и нутрициологии`
- Пункт 4: `10 лет на рынке` — `Мы начали в 2015 и знаем, что работает, а что — нет`
- Пункт 5: `12 000+ успешных трансформаций` — `Реальные результаты реальных людей`
- CTA: `Пройти бесплатный опрос →`
- Под кнопкой: `10 вопросов · 2 минуты · Без регистрации`

---

#### Screen 4: Comfort (No extremes)

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   Забудь о жёстких диетах и изнурительных тренировках          │
│                                                                 │
│   ┌───────────────────────────────────────────────────────────┐ │
│   │ 🍽️ Без экстремальных диет                                 │ │
│   │    Никаких голодовок и запретов. Ты будешь есть вкусно   │ │
│   │    и достаточно — просто осознанно.                      │ │
│   └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│   ┌───────────────────────────────────────────────────────────┐ │
│   │ 🏃 Без изнурительных тренировок                           │ │
│   │    30-40 минут активности, которая тебе нравится.        │ │
│   │    Не надо жить в зале.                                  │ │
│   └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│   ┌───────────────────────────────────────────────────────────┐ │
│   │ 📈 Шаг за шагом                                           │ │
│   │    Понятный процесс с маленькими победами каждую неделю. │ │
│   │    Мы не торопим — мы ведём.                             │ │
│   └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│   ┌───────────────────────────────────────────────────────────┐ │
│   │ 💬 Эмпатичная поддержка                                   │ │
│   │    Кураторы, которые понимают. Без осуждения, с заботой. │ │
│   └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│   ┌───────────────────────────────────────────────────────────┐ │
│   │ 🔄 Мягкая адаптация                                       │ │
│   │    Новые привычки встраиваются в твою жизнь постепенно.  │ │
│   │    Без стресса и откатов.                                │ │
│   └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│         [ Начать трансформацию мягко → ]                       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Текст:**
- Заголовок: `Забудь о жёстких диетах и изнурительных тренировках`
- Пункт 1: `Без экстремальных диет` — `Никаких голодовок и запретов. Ты будешь есть вкусно и достаточно — просто осознанно.`
- Пункт 2: `Без изнурительных тренировок` — `30-40 минут активности, которая тебе нравится. Не надо жить в зале.`
- Пункт 3: `Шаг за шагом` — `Понятный процесс с маленькими победами каждую неделю. Мы не торопим — мы ведём.`
- Пункт 4: `Эмпатичная поддержка` — `Кураторы, которые понимают. Без осуждения, с заботой.`
- Пункт 5: `Мягкая адаптация` — `Новые привычки встраиваются в твою жизнь постепенно. Без стресса и откатов.`
- CTA: `Узнать свой индекс здоровья →`
- Под кнопкой: `Бесплатный опрос · 2 минуты`

---

#### Screen 5: Urgency (Time limit + final CTA)

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   ⏰ Твой шанс изменить всё — СЕЙЧАС                           │
│                                                                 │
│   ┌───────────────────────────────────────────────────────────┐ │
│   │                                                           │ │
│   │         Скидка 40% сгорает через:                        │ │
│   │                                                           │ │
│   │              11 : 45 : 32                                 │ │
│   │             часов  мин   сек                              │ │
│   │                                                           │ │
│   └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│   Ты уже много раз откладывал.                                 │
│   "С понедельника", "после праздников", "когда будет время".   │
│                                                                 │
│   Но идеального момента не будет.                              │
│   Есть только этот — прямо сейчас.                             │
│                                                                 │
│   Сделай маленький шаг: пройди опрос за 2 минуты.              │
│   Мы покажем, с чего начать — а дальше поведём за руку.        │
│                                                                 │
│   ┌───────────────────────────────────────────────────────────┐ │
│   │                                                           │ │
│   │       [ 🚀 Пройти опрос и забрать скидку 40% ]           │ │
│   │                                                           │ │
│   └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│   🔒 Мы не передаём данные третьим лицам                       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Текст:**
- Заголовок: `Твой шанс изменить всё — СЕЙЧАС`
- Таймер: `Скидка 40% сгорает через: HH:MM:SS`
- Текст: `Ты уже много раз откладывал. "С понедельника", "после праздников", "когда будет время". Но идеального момента не будет. Есть только этот — прямо сейчас.`
- Призыв: `Сделай маленький шаг: пройди бесплатный опрос за 2 минуты. Мы покажем, с чего начать — а дальше поведём за руку.`
- CTA: `🚀 Начать бесплатный опрос`
- Под кнопкой: `После опроса — твой индекс здоровья + скидка 40%`
- Trust: `🔒 Мы не передаём данные третьим лицам`

---

#### Timer Logic

```tsx
// 12-hour countdown from first visit (stored in localStorage)
const getExpiryTime = () => {
  const stored = localStorage.getItem('promo_expires');
  if (stored) return new Date(stored);

  const expires = new Date(Date.now() + 12 * 60 * 60 * 1000);
  localStorage.setItem('promo_expires', expires.toISOString());
  return expires;
};
```

---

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

> **Status:** `[x] Approved` — Phases 1-3 complete

---

### Phase 1: Bootstrap ✅

**Goal:** Project setup, design system, routing, Docker — deployable skeleton

- [x] Create `frontend/` directory
- [x] Initialize Vite + React + TypeScript
- [x] Install dependencies:
  - tailwindcss
  - @tanstack/react-query
  - react-router-dom
  - echarts + echarts-for-react
  - react-hook-form + zod + @hookform/resolvers
  - framer-motion
  - lucide-react
  - clsx / tailwind-merge
  - @fontsource/ibm-plex-sans
- [x] Configure Tailwind with pht.space design tokens
- [x] Set up project structure:

```
frontend/
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css           # Tailwind + font imports
│   ├── components/
│   │   ├── ui/             # Button, Card, Input, etc.
│   │   ├── layout/         # Header, Footer, Container
│   │   ├── charts/         # ECharts wrappers
│   │   ├── survey/         # Wizard components
│   │   └── dashboard/      # Results components
│   ├── pages/
│   │   ├── Landing.tsx
│   │   ├── Survey.tsx
│   │   └── Results.tsx
│   ├── api/
│   │   └── surveys.ts
│   ├── types/
│   │   └── survey.ts
│   └── lib/
│       └── utils.ts
├── tailwind.config.js
├── vite.config.ts
├── nginx.conf
├── Dockerfile
└── package.json
```

- [x] Create routing (react-router-dom)
- [x] Create base UI components: Button, Card, Container
- [x] Create Dockerfile (multi-stage build)
- [x] Create nginx.conf (SPA routing + /api/* proxy)
- [x] Verify: `npm run build && docker build`

**Verification:** ✅ App runs, routes work, Docker builds successfully

---

### Phase 2: Landing ✅

**Goal:** 5-screen sales landing with timer and CTAs

- [x] Create Header component (logo, nav)
- [x] Create Footer component
- [x] Create CountdownTimer component (12h, localStorage)
- [x] Screen 1: Hero section
  - Timer bar
  - Main headline + subtitle
  - Step indicator (① → ② → ③)
  - CTA button
  - Bonus badge
- [x] Screen 2: Social Proof
  - Testimonial cards (3 reviews)
  - CTA button
- [x] Screen 3: Expertise
  - 5 trust points with icons
  - CTA button
- [x] Screen 4: Comfort
  - 6 benefit cards (added "Результат навсегда")
  - CTA button
- [x] Screen 5: Urgency
  - Large countdown timer
  - Emotional copy
  - Final CTA button
- [x] Add scroll animations (Framer Motion)
- [x] Responsive design (mobile-first)

**Verification:** ✅ All 5 screens render, timer counts down, CTAs navigate to /survey

---

### Phase 3: Survey ✅

**Goal:** 10-step wizard with validation and localStorage persistence

- [x] Create Zod schema for all 10 fields
- [x] Create SurveyForm container with React Hook Form
- [x] Create step components (all in SurveyForm.tsx):
  - NameStep (text input)
  - AgeStep (number input)
  - ActivityLevelStep (radio group)
  - GoalStep (radio group)
  - WorkoutsStep (number input)
  - SleepStep (number input)
  - StressStep (slider)
  - WaterStep (number input)
  - FastfoodStep (radio group)
  - SmokesStep (yes/no buttons)
- [x] Create ProgressBar component
- [x] Create QuestionCard wrapper
- [x] Add step transitions (Framer Motion)
- [x] Implement localStorage persistence (data + step)
- [x] Implement back/next navigation
- [x] Implement per-step validation (errors show after clicking Next)
- [x] Create API client (POST /api/v1/surveys)
- [x] Submit → redirect to /results/:id
- [x] Runtime config (/config.json) for API URL

**Verification:** ✅ Complete survey flow, data persists on refresh, submits to API

---

### Phase 4: Dashboard

**Goal:** Results page with charts and insights

- [ ] Create API client (GET /api/v1/surveys/:id)
- [ ] Create loading state
- [ ] Create error state
- [ ] Create GaugeCard component (ECharts gauge)
- [ ] Create MetricsGrid (4 gauges)
- [ ] Create RadarChart component
- [ ] Create DimensionBars component
- [ ] Create DonutChart component (good vs needs work)
- [ ] Create InsightCard component
  - Persona tag
  - Summary text
  - Strengths list
  - Improvement areas list
- [ ] Create RecommendationList component
- [ ] Create AlertsSection component
- [ ] Create CTA section (upsell)
- [ ] Add entrance animations
- [ ] Color coding (green/yellow/red based on scores)
- [ ] Responsive layout

**Verification:** All data renders, charts animate, responsive on all devices

---

## Success Criteria

**Phase 1:**
- [ ] `npm run dev` works
- [ ] Routes navigate correctly
- [ ] Design tokens visible (colors, fonts)
- [ ] `docker build` succeeds

**Phase 2:**
- [ ] All 5 landing screens render
- [ ] Timer counts down from 12h
- [ ] Timer persists across page refresh
- [ ] CTAs navigate to /survey
- [ ] Responsive on mobile/tablet/desktop

**Phase 3:**
- [ ] All 10 steps work
- [ ] Validation shows errors
- [ ] Data persists in localStorage
- [ ] Back/next navigation works
- [ ] Step transitions animate
- [ ] Submit calls API and redirects

**Phase 4:**
- [ ] Data fetches from API
- [ ] All charts render with animations
- [ ] Tooltips work on hover
- [ ] Insights display correctly
- [ ] Recommendations list renders
- [ ] Alerts show when applicable
- [ ] Responsive layout works

## Design System (from pht.space)

### Font

```css
font-family: "IBM Plex Sans", sans-serif;
```

Install via Google Fonts or npm: `@fontsource/ibm-plex-sans`

### Color Palette

#### Primary Colors

| Name | Hex | Tailwind Config | Usage |
|------|-----|-----------------|-------|
| Primary Blue | `#2b50ed` | `primary-500` | Buttons, links, accents |
| Primary Hover | `#576ced` | `primary-400` | Button hover |
| Primary Dark | `#3736d7` | `primary-600` | Active states |
| Light Blue | `#e0e8f6` | `primary-100` | Light button bg |
| Very Light Blue | `#eff1fd` | `primary-50` | Subtle backgrounds |

#### Neutrals

| Name | Hex | Tailwind Config | Usage |
|------|-----|-----------------|-------|
| Dark Text | `#22252c` | `gray-900` | Headings |
| Body Text | `#30333d` | `gray-700` | Paragraphs |
| Muted Text | `#5a5f6d` | `gray-500` | Secondary text |
| Light Gray | `#bdbfc4` | `gray-300` | Borders, disabled |
| Background | `#f3f3f4` | `gray-50` | Page background |
| White | `#ffffff` | `white` | Cards, surfaces |

#### Status Colors (for metrics)

| Name | Hex | Range | Usage |
|------|-----|-------|-------|
| Success Green | `#12c97a` | 71-100 | Good metrics |
| Warning Orange | `#ef963c` | 41-70 | Moderate metrics |
| Error Red | `#fa624b` | 0-40 | Poor metrics |
| Deep Green | `#0c8c6d` | - | Success dark variant |
| Deep Red | `#e54a39` | - | Error dark variant |

#### Accent Colors

| Name | Hex | Usage |
|------|-----|-------|
| Purple | `#6f3dd0` | Special accents |
| Deep Purple | `#7209b7` | Purple dark variant |

### Gradients

```css
/* Hero/CTA gradient */
background: linear-gradient(99.79deg, #8269E9 7.38%, #374DD8 92.67%);
```

### Button Styles

```css
/* Light Button (default) */
.btn-light {
  background-color: #e0e8f6;
  color: #2b50ed;
}
.btn-light:hover {
  background-color: #576ced;
  color: #ffffff;
}

/* Primary Button */
.btn-primary {
  background-color: #2b50ed;
  color: #ffffff;
}
.btn-primary:hover {
  background-color: #3736d7;
  color: #ffffff;
}
```

### Tailwind Config

```js
// tailwind.config.js
export default {
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#eff1fd',
          100: '#e0e8f6',
          200: '#d6dcff',
          300: '#b6c8f9',
          400: '#576ced',
          500: '#2b50ed',
          600: '#3736d7',
        },
        gray: {
          50: '#f3f3f4',
          300: '#bdbfc4',
          500: '#5a5f6d',
          700: '#30333d',
          900: '#22252c',
        },
        success: '#12c97a',
        warning: '#ef963c',
        error: '#fa624b',
      },
    },
  },
}
```

### Icons

Use **Lucide React** (`lucide-react`) — modern, consistent icon set.

### Charts (Apache ECharts)

Library: `echarts` + `echarts-for-react`

**Why ECharts:**
- Native gauge, radar, donut support
- Rich animations (entrance, update, hover)
- Interactive tooltips (customizable, follow cursor)
- Tree-shakeable (import only needed chart types)

**Chart types needed:**
| Chart | ECharts Type | Usage |
|-------|--------------|-------|
| Gauge | `type: 'gauge'` | Health index, key metrics (semi-circle) |
| Radar | `type: 'radar'` | Multi-dimension comparison |
| Donut | `type: 'pie'` + radius | Good vs Needs Work |
| Bars | `type: 'bar'` | Dimension scores |

**Examples:** https://echarts.apache.org/examples/en/index.html

### Forms & Wizard (React Hook Form + Zod)

Library: `react-hook-form` + `zod` + `@hookform/resolvers`

**Why this combo:**
- React Hook Form — performant, minimal re-renders
- Zod — TypeScript-first validation schemas
- Headless — full control over UI/styling

**Wizard animations** with `framer-motion`:
```tsx
<AnimatePresence mode="wait">
  <motion.div
    key={step}
    initial={{ opacity: 0, x: 50 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -50 }}
    transition={{ duration: 0.3 }}
  >
    {currentStepComponent}
  </motion.div>
</AnimatePresence>
```

**localStorage persistence:**
```tsx
// Auto-save on change
useEffect(() => {
  const sub = form.watch((data) => localStorage.setItem('survey', JSON.stringify(data)));
  return () => sub.unsubscribe();
}, [form.watch]);

// Load on mount
defaultValues: JSON.parse(localStorage.getItem('survey') || '{}')
```

## Dependencies

- Depends on: Task 0 (Docker), Task 2 (API endpoints)
- Blocks: None (final deliverable)
