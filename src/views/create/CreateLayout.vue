<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import StepIndicator from '../../components/form/StepIndicator.vue'
const route = useRoute()
const currentStep = computed(() => route.name === 'CreateStep2' ? 2 : route.name === 'CreateStep3' ? 3 : 1)
</script>

<template>
  <div class="max-w-2xl mx-auto">
    <h1 class="text-2xl font-bold text-slate-800 mb-6">Create Campaign</h1>
    <StepIndicator :currentStep="currentStep" />
    <div class="bg-white rounded-xl shadow-sm p-6 mt-6">
      <RouterView />
    </div>
  </div>
</template>
