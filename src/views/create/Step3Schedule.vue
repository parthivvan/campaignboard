<script setup>
import { storeToRefs } from 'pinia'
import { useFormStore } from '../../stores/formStore'
import { useCampaignStore } from '../../stores/campaignStore'
import { useRouter } from 'vue-router'
import { ref } from 'vue'
import { useToast } from 'primevue/usetoast'
import Button from 'primevue/button'
import Step3Form from '../../components/form/Step3Form.vue'

const formStore = useFormStore()
const campaignStore = useCampaignStore()
const { schedule, isStep3Valid, formPayload } = storeToRefs(formStore)
const router = useRouter()
const toast = useToast()
const submitting = ref(false)

async function submit() {
  submitting.value = true
  try {
    await campaignStore.createCampaign(formPayload.value)
    formStore.resetForm()
    toast.add({
      severity: 'success',
      summary: 'Campaign Created',
      detail: `"${formPayload.value.name}" has been saved as Draft.`,
      life: 4000
    })
    router.push({ name: 'Dashboard' })
  } catch {
    toast.add({
      severity: 'error',
      summary: 'Failed to Create Campaign',
      detail: 'Could not save campaign. Please try again.',
      life: 5000
    })
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="space-y-4">
    <Step3Form :schedule="schedule" />
    <div class="flex justify-between pt-2">
      <Button label="Back" icon="pi pi-arrow-left" severity="secondary" text @click="router.push({ name: 'CreateStep2' })" />
      <Button label="Launch Campaign" icon="pi pi-send" :loading="submitting" :disabled="!isStep3Valid" @click="submit" />
    </div>
  </div>
</template>
