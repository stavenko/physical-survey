import { z } from 'zod'

export const activityLevels = [
  { value: 'Низкий', label: 'Низкий', description: 'Сидячий образ жизни, минимум движения' },
  { value: 'Средний', label: 'Средний', description: 'Умеренные тренировки 3-4 раза в неделю' },
  { value: 'Высокий', label: 'Высокий', description: 'Интенсивные тренировки 5+ раз в неделю' },
  { value: 'Очень высокий', label: 'Очень высокий', description: 'Профессиональные тренировки каждый день' },
] as const

export const goals = [
  { value: 'Похудение', label: 'Похудеть', description: 'Снизить вес и уменьшить жировую массу' },
  { value: 'Набор массы', label: 'Набрать мышцы', description: 'Увеличить мышечную массу' },
  { value: 'Поддержание формы', label: 'Поддержать форму', description: 'Сохранить текущий вес и форму' },
  { value: 'Улучшение здоровья', label: 'Улучшить здоровье', description: 'Повысить общее самочувствие' },
] as const

export const fastfoodFrequencies = [
  { value: 'Никогда', label: 'Никогда', description: 'Не ем фастфуд' },
  { value: 'Редко', label: 'Редко', description: '1-2 раза в месяц' },
  { value: 'Иногда', label: 'Иногда', description: '1-2 раза в неделю' },
  { value: 'Часто', label: 'Часто', description: '3-4 раза в неделю' },
  { value: 'Очень часто', label: 'Очень часто', description: 'Почти каждый день' },
] as const

export const surveySchema = z.object({
  name: z.string().min(2, 'Введите имя (минимум 2 символа)'),
  age: z.number({ message: 'Укажите возраст' })
    .min(18, 'Минимальный возраст — 18 лет')
    .max(80, 'Максимальный возраст — 80 лет'),
  activity_level: z.enum(['Низкий', 'Средний', 'Высокий', 'Очень высокий'], {
    message: 'Выберите уровень активности',
  }),
  goal: z.enum(['Похудение', 'Набор массы', 'Поддержание формы', 'Улучшение здоровья'], {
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
  fastfood_frequency: z.enum(['Никогда', 'Редко', 'Иногда', 'Часто', 'Очень часто'], {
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
