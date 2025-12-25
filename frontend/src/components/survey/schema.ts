import { z } from 'zod'

export const activityLevels = [
  { value: 'sedentary', label: 'Низкий', description: 'Сидячий образ жизни, минимум движения' },
  { value: 'light', label: 'Лёгкий', description: 'Лёгкая активность 1-2 раза в неделю' },
  { value: 'moderate', label: 'Средний', description: 'Умеренные тренировки 3-4 раза в неделю' },
  { value: 'active', label: 'Высокий', description: 'Интенсивные тренировки 5+ раз в неделю' },
] as const

export const goals = [
  { value: 'lose_weight', label: 'Похудеть', description: 'Снизить вес и уменьшить жировую массу' },
  { value: 'gain_muscle', label: 'Набрать мышцы', description: 'Увеличить мышечную массу' },
  { value: 'maintain', label: 'Поддержать форму', description: 'Сохранить текущий вес и форму' },
  { value: 'improve_health', label: 'Улучшить здоровье', description: 'Повысить общее самочувствие' },
] as const

export const fastfoodFrequencies = [
  { value: 'never', label: 'Никогда', description: 'Не ем фастфуд' },
  { value: 'rarely', label: 'Редко', description: '1-2 раза в месяц' },
  { value: 'sometimes', label: 'Иногда', description: '1-2 раза в неделю' },
  { value: 'often', label: 'Часто', description: '3-4 раза в неделю' },
  { value: 'daily', label: 'Каждый день', description: 'Почти каждый день' },
] as const

export const surveySchema = z.object({
  name: z.string().min(2, 'Введите имя (минимум 2 символа)'),
  age: z.number({ message: 'Укажите возраст' })
    .min(18, 'Минимальный возраст — 18 лет')
    .max(80, 'Максимальный возраст — 80 лет'),
  activity_level: z.enum(['sedentary', 'light', 'moderate', 'active'], {
    message: 'Выберите уровень активности',
  }),
  goal: z.enum(['lose_weight', 'gain_muscle', 'maintain', 'improve_health'], {
    message: 'Выберите цель',
  }),
  workouts_per_week: z.number({ message: 'Укажите количество тренировок' })
    .min(0, 'Минимум — 0')
    .max(7, 'Максимум — 7 в неделю'),
  sleep_hours: z.number({ message: 'Укажите часы сна' })
    .min(4, 'Минимум — 4 часа')
    .max(12, 'Максимум — 12 часов'),
  stress_level: z.number({ message: 'Укажите уровень стресса' })
    .min(1, 'Минимум — 1')
    .max(10, 'Максимум — 10'),
  water_liters: z.number({ message: 'Укажите количество воды' })
    .min(0, 'Минимум — 0')
    .max(5, 'Максимум — 5 литров'),
  fastfood_frequency: z.enum(['never', 'rarely', 'sometimes', 'often', 'daily'], {
    message: 'Выберите частоту',
  }),
  smokes: z.boolean({ message: 'Ответьте на вопрос' }),
})

export type SurveyFormData = z.infer<typeof surveySchema>

export const defaultValues: Partial<SurveyFormData> = {
  stress_level: 5,
  workouts_per_week: 2,
  sleep_hours: 7,
  water_liters: 1.5,
}
