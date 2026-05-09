<script setup>
import { storeToRefs } from 'pinia'
import { useFormStore } from '../../stores/formStore'
import { useRouter } from 'vue-router'
import Button from 'primevue/button'
import Step1Form from '../../components/form/Step1Form.vue'

const formStore = useFormStore()
const { details, isStep1Valid, completedSteps } = storeToRefs(formStore)
const router = useRouter()
const channelOptions = ['Email', 'SMS', 'Push']
const typeOptions = ['Loyalty', 'Campaign', 'Referral']
function next() { completedSteps.value.step1 = true; router.push({ name: 'CreateStep2' }) }
</script>

<template>
  <div class="space-y-4">
    <Step1Form :details="details" :channelOptions="channelOptions" :typeOptions="typeOptions" />
    <div class="flex justify-end pt-2">
      <Button label="Next: Audience" icon="pi pi-arrow-right" iconPos="right" :disabled="!isStep1Valid" @click="next" />
    </div>
  </div>
</template>
