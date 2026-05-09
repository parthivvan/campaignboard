<script setup>
import { ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useFormStore } from '../../stores/formStore'
import { useRouter } from 'vue-router'
import { audienceApi } from '../../services/api'
import { useToast } from 'primevue/usetoast'
import Button from 'primevue/button'
import Step2Form from '../../components/form/Step2Form.vue'

const formStore = useFormStore()
const { audience, isStep2Valid, completedSteps } = storeToRefs(formStore)
const router = useRouter()
const toast = useToast()
const audienceOptions = ref([])
const loading = ref(false)

onMounted(async () => {
  loading.value = true
  try {
    audienceOptions.value = await audienceApi.getAll()
  } catch {
    toast.add({
      severity: 'error',
      summary: 'Could Not Load Audiences',
      detail: 'Check that json-server is running on port 3001.',
      life: 5000
    })
  } finally {
    loading.value = false
  }
})

function onSelect(selected) {
  audience.value.audienceId = selected.id
  audience.value.audienceName = selected.name
  audience.value.estimatedReach = selected.size
}
</script>

<template>
  <div class="space-y-4">
    <Step2Form :loading="loading" :audienceOptions="audienceOptions" :audience="audience" @select="onSelect" />
    <div class="flex justify-between pt-2">
      <Button label="Back" icon="pi pi-arrow-left" severity="secondary" text @click="router.push({ name: 'CreateStep1' })" />
      <Button label="Next: Schedule" icon="pi pi-arrow-right" iconPos="right" :disabled="!isStep2Valid" @click="() => { completedSteps.value.step2 = true; router.push({ name: 'CreateStep3' }) }" />
    </div>
  </div>
</template>
