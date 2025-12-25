import { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { RadioGroup } from '@/components/ui/RadioGroup'
import { Slider } from '@/components/ui/Slider'
import { BooleanChoice } from '@/components/ui/BooleanChoice'
import { ProgressBar } from './ProgressBar'
import { QuestionCard } from './QuestionCard'
import {
  surveySchema,
  type SurveyFormData,
  defaultValues,
  activityLevels,
  goals,
  fastfoodFrequencies,
} from './schema'
import { submitSurvey } from '@/api/surveys'

const STORAGE_KEY = 'survey_data'
const STEP_KEY = 'survey_step'
const TOTAL_STEPS = 10

const stepFields: (keyof SurveyFormData)[] = [
  'name',
  'age',
  'activity_level',
  'goal',
  'workouts_per_week',
  'sleep_hours',
  'stress_level',
  'water_liters',
  'fastfood_frequency',
  'smokes',
]

interface Section {
  title: string
  steps: number[]
}

const sections: Section[] = [
  { title: 'О вас', steps: [1, 2] },
  { title: 'Активность и цели', steps: [3, 4, 5] },
  { title: 'Восстановление', steps: [6, 7] },
  { title: 'Питание и привычки', steps: [8, 9, 10] },
]

function getSectionForStep(step: number): { section: Section; sectionIndex: number; stepInSection: number } {
  for (let i = 0; i < sections.length; i++) {
    const section = sections[i]
    const stepIndex = section.steps.indexOf(step)
    if (stepIndex !== -1) {
      return { section, sectionIndex: i, stepInSection: stepIndex + 1 }
    }
  }
  return { section: sections[0], sectionIndex: 0, stepInSection: 1 }
}

function loadFromStorage(): Partial<SurveyFormData> {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) return defaultValues
  try {
    return { ...defaultValues, ...JSON.parse(stored) }
  } catch {
    return defaultValues
  }
}

function loadStep(): number {
  const stored = localStorage.getItem(STEP_KEY)
  if (!stored) return 1
  const step = parseInt(stored, 10)
  return step >= 1 && step <= TOTAL_STEPS ? step : 1
}

export function SurveyForm() {
  const navigate = useNavigate()
  const [step, setStepState] = useState(loadStep)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const setStep = (newStep: number) => {
    setStepState(newStep)
    localStorage.setItem(STEP_KEY, String(newStep))
  }

  const form = useForm<SurveyFormData>({
    resolver: zodResolver(surveySchema),
    defaultValues: loadFromStorage(),
    mode: 'onChange',
  })

  const { control, watch, trigger, handleSubmit, formState: { errors } } = form
  const [validatedSteps, setValidatedSteps] = useState<Set<number>>(new Set())

  // Save to localStorage on every change
  useEffect(() => {
    const subscription = watch((data) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    })
    return () => subscription.unsubscribe()
  }, [watch])

  const currentField = stepFields[step - 1]

  const goNext = async () => {
    setValidatedSteps(prev => new Set(prev).add(step))
    const isValid = await trigger(currentField)
    if (isValid) {
      if (step < TOTAL_STEPS) {
        setStep(step + 1)
      }
    }
  }

  const goBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const onSubmit = async (data: SurveyFormData) => {
    setIsSubmitting(true)
    setSubmitError(null)
    try {
      const result = await submitSurvey(data)
      localStorage.removeItem(STORAGE_KEY)
      localStorage.removeItem(STEP_KEY)
      navigate(`/results/${result.survey.id}`)
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Ошибка отправки')
      setIsSubmitting(false)
    }
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <QuestionCard step={step} title="Как вас зовут?" subtitle="Мы будем обращаться к вам по имени">
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  placeholder="Введите имя"
                  autoFocus
                  error={errors.name?.message}
                />
              )}
            />
          </QuestionCard>
        )

      case 2:
        return (
          <QuestionCard step={step} title="Сколько вам лет?" subtitle="Возраст влияет на рекомендации">
            <Controller
              name="age"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  type="number"
                  placeholder="Введите возраст"
                  min={18}
                  max={80}
                  value={field.value ?? ''}
                  onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                  error={errors.age?.message}
                />
              )}
            />
          </QuestionCard>
        )

      case 3:
        return (
          <QuestionCard step={step} title="Какой у вас уровень активности?" subtitle="Оцените вашу обычную физическую нагрузку">
            <Controller
              name="activity_level"
              control={control}
              render={({ field }) => (
                <RadioGroup
                  name="activity_level"
                  options={activityLevels}
                  value={field.value}
                  onChange={field.onChange}
                  error={validatedSteps.has(3) ? errors.activity_level?.message : undefined}
                />
              )}
            />
          </QuestionCard>
        )

      case 4:
        return (
          <QuestionCard step={step} title="Какая у вас цель?" subtitle="Выберите главную цель на ближайшие месяцы">
            <Controller
              name="goal"
              control={control}
              render={({ field }) => (
                <RadioGroup
                  name="goal"
                  options={goals}
                  value={field.value}
                  onChange={field.onChange}
                  error={validatedSteps.has(4) ? errors.goal?.message : undefined}
                />
              )}
            />
          </QuestionCard>
        )

      case 5:
        return (
          <QuestionCard step={step} title="Сколько раз в неделю тренируетесь?" subtitle="Любые физические занятия">
            <Controller
              name="workouts_per_week"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  type="number"
                  placeholder="0-7"
                  min={0}
                  max={7}
                  value={field.value ?? ''}
                  onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                  error={errors.workouts_per_week?.message}
                />
              )}
            />
          </QuestionCard>
        )

      case 6:
        return (
          <QuestionCard step={step} title="Сколько часов спите?" subtitle="В среднем за ночь">
            <Controller
              name="sleep_hours"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  type="number"
                  placeholder="4-12"
                  min={4}
                  max={12}
                  step={0.5}
                  value={field.value ?? ''}
                  onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                  error={errors.sleep_hours?.message}
                />
              )}
            />
          </QuestionCard>
        )

      case 7:
        return (
          <QuestionCard step={step} title="Оцените уровень стресса" subtitle="1 — спокойствие, 10 — сильный стресс">
            <Controller
              name="stress_level"
              control={control}
              render={({ field }) => (
                <Slider
                  value={field.value ?? 5}
                  onChange={field.onChange}
                  min={1}
                  max={10}
                  minLabel="Спокойно"
                  maxLabel="Стресс"
                  error={errors.stress_level?.message}
                />
              )}
            />
          </QuestionCard>
        )

      case 8:
        return (
          <QuestionCard step={step} title="Сколько воды пьёте в день?" subtitle="Литров чистой воды">
            <Controller
              name="water_liters"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  type="number"
                  placeholder="0-5"
                  min={0}
                  max={5}
                  step={0.5}
                  value={field.value ?? ''}
                  onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                  error={errors.water_liters?.message}
                />
              )}
            />
          </QuestionCard>
        )

      case 9:
        return (
          <QuestionCard step={step} title="Как часто едите фастфуд?" subtitle="Бургеры, пицца, картошка фри и т.д.">
            <Controller
              name="fastfood_frequency"
              control={control}
              render={({ field }) => (
                <RadioGroup
                  name="fastfood_frequency"
                  options={fastfoodFrequencies}
                  value={field.value}
                  onChange={field.onChange}
                  error={validatedSteps.has(9) ? errors.fastfood_frequency?.message : undefined}
                />
              )}
            />
          </QuestionCard>
        )

      case 10:
        return (
          <QuestionCard step={step} title="Вы курите?" subtitle="Включая электронные сигареты">
            <Controller
              name="smokes"
              control={control}
              render={({ field }) => (
                <BooleanChoice
                  value={field.value}
                  onChange={field.onChange}
                  error={validatedSteps.has(10) ? errors.smokes?.message : undefined}
                />
              )}
            />
          </QuestionCard>
        )

      default:
        return null
    }
  }

  const { section, sectionIndex } = getSectionForStep(step)

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full">
      <ProgressBar
        currentStep={step}
        totalSteps={TOTAL_STEPS}
        sectionTitle={section.title}
        sectionIndex={sectionIndex}
        totalSections={sections.length}
        className="mb-8"
      />

      {renderStep()}

      {submitError && (
        <p className="text-center text-error mt-4">{submitError}</p>
      )}

      <div className="flex justify-between mt-8 max-w-lg mx-auto">
        <Button
          type="button"
          variant="secondary"
          onClick={goBack}
          disabled={step === 1}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Назад
        </Button>

        {step < TOTAL_STEPS ? (
          <Button
            type="button"
            onClick={goNext}
            className="flex items-center gap-2"
          >
            Далее
            <ArrowRight className="w-4 h-4" />
          </Button>
        ) : (
          <Button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Отправка...
              </>
            ) : (
              'Получить результат'
            )}
          </Button>
        )}
      </div>
    </form>
  )
}
