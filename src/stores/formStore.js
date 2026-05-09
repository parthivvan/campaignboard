import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useFormStore = defineStore('form', () => {
  const details = ref({ name: '', channel: null, type: null, description: '' })
  const audience = ref({ audienceId: null, audienceName: '', estimatedReach: 0 })
  const schedule = ref({ startDate: null, endDate: null, budget: null, launchImmediately: false })
  const completedSteps = ref({ step1: false, step2: false, step3: false })

  const isStep1Valid = computed(() => details.value.name.trim().length > 0 && details.value.channel !== null && details.value.type !== null)
  const isStep2Valid = computed(() => audience.value.audienceId !== null)
  const isStep3Valid = computed(() => schedule.value.startDate !== null && schedule.value.endDate !== null && schedule.value.budget > 0)

  const formatDate = (date) => {
    if (!date) return null
    if (typeof date === 'string') return date
    return new Date(date).toISOString().slice(0, 10)
  }

  const formPayload = computed(() => ({
    name: details.value.name,
    channel: details.value.channel,
    type: details.value.type,
    description: details.value.description,
    audience: audience.value.audienceName,
    startDate: formatDate(schedule.value.startDate),
    endDate: formatDate(schedule.value.endDate),
    budget: schedule.value.budget,
    status: 'Draft'
  }))

  function resetForm() {
    details.value = { name: '', channel: null, type: null, description: '' }
    audience.value = { audienceId: null, audienceName: '', estimatedReach: 0 }
    schedule.value = { startDate: null, endDate: null, budget: null, launchImmediately: false }
    completedSteps.value = { step1: false, step2: false, step3: false }
  }

  return { details, audience, schedule, completedSteps, isStep1Valid, isStep2Valid, isStep3Valid, formPayload, resetForm }
})
